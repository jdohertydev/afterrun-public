// AfterRun public portfolio sample.
// Illustrative Strava webhook handling only: this file is not imported by the
// Next.js runtime and does not connect to Strava, Supabase, or any live service.

import { createHmac, timingSafeEqual } from "node:crypto";

const SIGNATURE_TOLERANCE_SECONDS = 5 * 60;

type WebhookConfig = {
  verificationToken: string;
  signingSecret: string;
};

type StravaWebhookPayload = {
  object_type?: unknown;
  object_id?: unknown;
  aspect_type?: unknown;
};

type InvalidateConnectionResult = {
  invalidated: boolean;
};

type WebhookServices = {
  invalidateStoredConnectionForAthlete: (
    athleteId: number,
  ) => Promise<InvalidateConnectionResult>;
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
    },
  });
}

function asNumber(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function parseSignatureHeader(signatureHeader: string | null) {
  if (!signatureHeader) {
    return null;
  }

  const parts = new Map(
    signatureHeader.split(",").map((part) => {
      const [key, value] = part.split("=", 2);

      return [key, value];
    }),
  );
  const timestamp = parts.get("t");
  const signature = parts.get("v1");

  return timestamp && signature ? { timestamp, signature } : null;
}

function isFreshTimestamp(timestamp: string, nowSeconds: number) {
  const timestampSeconds = Number(timestamp);

  return (
    Number.isFinite(timestampSeconds) &&
    Math.abs(nowSeconds - timestampSeconds) <= SIGNATURE_TOLERANCE_SECONDS
  );
}

function verifyWebhookSignature({
  rawBody,
  signatureHeader,
  signingSecret,
  nowSeconds = Date.now() / 1000,
}: {
  rawBody: string;
  signatureHeader: string | null;
  signingSecret: string;
  nowSeconds?: number;
}) {
  const parsedSignature = parseSignatureHeader(signatureHeader);

  if (!parsedSignature || !isFreshTimestamp(parsedSignature.timestamp, nowSeconds)) {
    return false;
  }

  const expectedSignature = createHmac("sha256", signingSecret)
    .update(`${parsedSignature.timestamp}.${rawBody}`)
    .digest("hex");
  const expected = Buffer.from(expectedSignature, "hex");
  const provided = Buffer.from(parsedSignature.signature, "hex");

  return provided.length === expected.length && timingSafeEqual(provided, expected);
}

export function handleWebhookValidation(request: Request, config: WebhookConfig) {
  const url = new URL(request.url);
  const mode = url.searchParams.get("hub.mode");
  const challenge = url.searchParams.get("hub.challenge");
  const verifyToken = url.searchParams.get("hub.verify_token");

  if (!mode || !challenge || !verifyToken) {
    return jsonResponse({ error: "Missing webhook validation parameters." }, 400);
  }

  if (mode !== "subscribe" || verifyToken !== config.verificationToken) {
    return jsonResponse({ error: "Invalid webhook validation request." }, 403);
  }

  return jsonResponse({ "hub.challenge": challenge });
}

export async function handleWebhookEvent(
  request: Request,
  config: WebhookConfig,
  services: WebhookServices,
) {
  // Use the raw body for signature verification. Do not parse JSON before
  // checking the signature, and do not log the raw payload.
  const rawBody = await request.text();
  const signatureHeader = request.headers.get("x-strava-signature");

  if (
    !verifyWebhookSignature({
      rawBody,
      signatureHeader,
      signingSecret: config.signingSecret,
    })
  ) {
    return jsonResponse({ error: "Invalid webhook signature." }, 403);
  }

  let payload: StravaWebhookPayload;

  try {
    payload = JSON.parse(rawBody) as StravaWebhookPayload;
  } catch {
    return jsonResponse({ error: "Invalid webhook payload." }, 400);
  }

  const athleteId = asNumber(payload.object_id);
  const isAthleteDeauthorisation =
    payload.object_type === "athlete" &&
    payload.aspect_type === "delete" &&
    athleteId !== null;

  if (!isAthleteDeauthorisation) {
    return jsonResponse({ ok: true, ignored: true });
  }

  // In the private implementation this invalidates server-side stored token
  // material for the athlete. This public sample intentionally omits database
  // details. Tokens must never be exposed to the browser or logs.
  const result = await services.invalidateStoredConnectionForAthlete(athleteId);

  return jsonResponse({
    ok: true,
    handled: "athlete_deauthorisation",
    invalidated: result.invalidated,
  });
}

// AfterRun public portfolio sample.
// Illustrative OAuth callback control flow only: this file is not imported by
// the Next.js runtime and intentionally omits live infrastructure details.

const MINIMUM_ACTIVITY_SCOPE = "activity:read";

type StoredOAuthState = {
  id: string;
  eventId: string;
  participantId: string;
  consentRecorded: boolean;
  expiresAt: Date;
};

type TokenExchangeResult = {
  athleteId: number;
  accessToken: string;
  refreshToken: string;
  expiresAt: Date;
  scope: string;
};

type OAuthCallbackServices = {
  verifyShortLivedOAuthState: (state: string) => Promise<StoredOAuthState | null>;
  exchangeAuthorisationCodeServerSide: (
    code: string,
  ) => Promise<TokenExchangeResult>;
  storeTokenMaterialServerSide: (connection: {
    participantId: string;
    eventId: string;
    athleteId: number;
    accessToken: string;
    refreshToken: string;
    expiresAt: Date;
    scope: string;
  }) => Promise<void>;
  markTimedRunnerConnectionComplete: (details: {
    participantId: string;
    eventId: string;
  }) => Promise<void>;
  consumeOAuthState: (stateId: string) => Promise<void>;
};

function redirectResponse(pathname: string, requestUrl: URL) {
  return Response.redirect(new URL(pathname, requestUrl), 303);
}

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json",
    },
  });
}

function scopeIncludesMinimumActivityRead(scope: string | null) {
  if (!scope) {
    return false;
  }

  return scope
    .split(/[,\s]+/)
    .filter(Boolean)
    .includes(MINIMUM_ACTIVITY_SCOPE);
}

function isExpired(value: Date) {
  return value.getTime() <= Date.now();
}

export async function handleOAuthCallback(
  request: Request,
  services: OAuthCallbackServices,
) {
  const requestUrl = new URL(request.url);
  const denied = requestUrl.searchParams.get("error") === "access_denied";
  const code = requestUrl.searchParams.get("code");
  const state = requestUrl.searchParams.get("state");
  const callbackScope = requestUrl.searchParams.get("scope");

  if (denied) {
    return redirectResponse("/events/demo/join", requestUrl);
  }

  if (!state) {
    return jsonResponse({ error: "Missing OAuth state." }, 400);
  }

  if (!code) {
    return jsonResponse({ error: "Missing authorisation code." }, 400);
  }

  if (!scopeIncludesMinimumActivityRead(callbackScope)) {
    return jsonResponse(
      { error: "AfterRun needs the minimum activity-read scope for matching." },
      400,
    );
  }

  const storedState = await services.verifyShortLivedOAuthState(state);

  if (!storedState || isExpired(storedState.expiresAt)) {
    return jsonResponse({ error: "Invalid or expired OAuth state." }, 400);
  }

  if (!storedState.consentRecorded) {
    return jsonResponse(
      { error: "Event-specific timed-runner consent is required." },
      409,
    );
  }

  // The private implementation exchanges the code server-side. This public
  // sample intentionally does not make a network call or include live client
  // credentials, endpoints, environment variables, or deployment details.
  const tokenResult =
    await services.exchangeAuthorisationCodeServerSide(code);

  if (!scopeIncludesMinimumActivityRead(tokenResult.scope)) {
    return jsonResponse(
      { error: "Token response did not include the minimum required scope." },
      400,
    );
  }

  // Token material must be stored server-side only. Do not expose access
  // tokens, refresh tokens, athlete identifiers, or raw OAuth responses to the
  // browser or logs.
  await services.storeTokenMaterialServerSide({
    participantId: storedState.participantId,
    eventId: storedState.eventId,
    athleteId: tokenResult.athleteId,
    accessToken: tokenResult.accessToken,
    refreshToken: tokenResult.refreshToken,
    expiresAt: tokenResult.expiresAt,
    scope: tokenResult.scope,
  });

  await services.markTimedRunnerConnectionComplete({
    participantId: storedState.participantId,
    eventId: storedState.eventId,
  });

  await services.consumeOAuthState(storedState.id);

  // Matching is deliberately separate from OAuth. AfterRun checks later for a
  // consenting runner's activity and displays only minimal result fields: no
  // GPS trace, map, heart rate, cadence, power, or full activity payload.
  return redirectResponse("/events/demo/results", requestUrl);
}

export type StravaSafeErrorCode =
  | "participant_consent_missing"
  | "strava_api_error"
  | "strava_auth_error"
  | "strava_connection_incomplete"
  | "strava_connection_missing"
  | "strava_rate_limited";

export const PARTICIPANT_CONSENT_MISSING_CODE =
  "participant_consent_missing" satisfies StravaSafeErrorCode;

export const STRAVA_CONNECTION_MISSING_CODE =
  "strava_connection_missing" satisfies StravaSafeErrorCode;

export function getStravaHttpSafeErrorCode(status: number): StravaSafeErrorCode {
  if (status === 401 || status === 403) {
    return "strava_auth_error";
  }

  if (status === 429) {
    return "strava_rate_limited";
  }

  return "strava_api_error";
}

/// <reference types="vitest" />

import { expect, test } from "vitest";
import { getStravaHttpSafeErrorCode } from "@/lib/stravaErrors";

test.each([
  [401, "strava_auth_error"],
  [403, "strava_auth_error"],
  [429, "strava_rate_limited"],
  [500, "strava_api_error"],
  [502, "strava_api_error"],
  [418, "strava_api_error"],
])("getStravaHttpSafeErrorCode maps HTTP %i safely", (status, code) => {
  expect(getStravaHttpSafeErrorCode(status)).toBe(code);
});

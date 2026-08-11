/// <reference types="vitest" />

import { expect, test } from "vitest";
import {
  previewRealStravaMatch,
  type StravaMatchingPreviewEventRules,
} from "@/lib/stravaMatchingPreview";
import type { SanitizedStravaActivitySummary } from "@/lib/stravaTypes";

const eventRules: StravaMatchingPreviewEventRules = {
  id: "synthetic-event",
  name: "Synthetic Matcher Test",
  event_date: "2026-05-13",
  expected_distance_km: 5,
  distance_tolerance_km: 0.15,
  scheduled_start_time: "09:00:00",
  start_window_before_minutes: 10,
  start_window_after_minutes: 20,
  first_check_time: "11:00:00",
  second_check_time: "12:00:00",
};

const cleanActivity: SanitizedStravaActivitySummary = {
  id: null,
  name: null,
  type: "Run",
  sport_type: "Run",
  start_date: "2026-05-13T07:02:00Z",
  start_date_local: "2026-05-13T09:02:00Z",
  distance: 5030,
  elapsed_time: 1500,
  moving_time: 1495,
  manual: false,
  private: false,
  visibility: "followers_only",
  upload_id: null,
};

test("previewRealStravaMatch requires review for a clean-looking manual Strava activity", () => {
  const preview = previewRealStravaMatch(
    [{ ...cleanActivity, manual: true }],
    eventRules,
    "first",
  );

  expect(preview.outcome.status).toBe("would_need_review");
  expect(preview.outcome.source).toBe("strava");
  expect(preview.outcome.reviewCategory).toBe("manual_activity");
  expect(preview.outcome.reviewReason).toBe(
    "Manual Strava activity requires organiser review.",
  );
});

test("previewRealStravaMatch keeps the same non-manual activity as a clean match", () => {
  const preview = previewRealStravaMatch([cleanActivity], eventRules, "first");

  expect(preview.outcome.status).toBe("would_match");
  expect(preview.outcome.source).toBe("strava");
  expect(preview.outcome.reviewCategory).toBeNull();
  expect(preview.outcome.reviewReason).toBeNull();
});

test("previewRealStravaMatch keeps elapsed/moving review behaviour for non-manual activities", () => {
  const preview = previewRealStravaMatch(
    [{ ...cleanActivity, elapsed_time: 1600, moving_time: 1490 }],
    eventRules,
    "first",
  );

  expect(preview.outcome.status).toBe("would_need_review");
  expect(preview.outcome.source).toBe("strava");
  expect(preview.outcome.reviewCategory).toBe("elapsed_moving_difference");
  expect(preview.outcome.reviewReason).toBe(
    "Elapsed time and moving time differ significantly.",
  );
});

test("previewRealStravaMatch requires review when a visible run starts outside the event window", () => {
  const preview = previewRealStravaMatch(
    [{ ...cleanActivity, start_date: "2026-05-13T07:45:00Z" }],
    eventRules,
    "first",
  );

  expect(preview.outcome.status).toBe("would_need_review");
  expect(preview.outcome.source).toBe("strava");
  expect(preview.outcome.reviewCategory).toBe("start_outside_window");
  expect(preview.outcome.reviewReason).toBe(
    "Activity started outside the expected window",
  );
});

test.each([
  ["short", 4800],
  ["long", 5200],
])(
  "previewRealStravaMatch requires review when distance is %s outside tolerance",
  (_distanceCase, distance) => {
    const preview = previewRealStravaMatch(
      [{ ...cleanActivity, distance }],
      eventRules,
      "first",
    );

    expect(preview.outcome.status).toBe("would_need_review");
    expect(preview.outcome.source).toBe("strava");
    expect(preview.outcome.reviewCategory).toBe(
      "distance_outside_tolerance",
    );
    expect(preview.outcome.reviewReason).toBe("Distance outside expected range");
  },
);

test("previewRealStravaMatch requires review for a visible non-run activity near the event window", () => {
  const preview = previewRealStravaMatch(
    [{ ...cleanActivity, type: "Ride", sport_type: "Ride" }],
    eventRules,
    "first",
  );

  expect(preview.outcome.status).toBe("would_need_review");
  expect(preview.outcome.source).toBe("strava");
  expect(preview.outcome.reviewCategory).toBe("wrong_activity_type");
  expect(preview.outcome.reviewReason).toBe("Activity sport type is not Run");
});

test("previewRealStravaMatch requires review when multiple clean possible activities exist", () => {
  const preview = previewRealStravaMatch(
    [
      cleanActivity,
      {
        ...cleanActivity,
        start_date: "2026-05-13T07:05:00Z",
        start_date_local: "2026-05-13T09:05:00Z",
        distance: 5040,
        elapsed_time: 1510,
        moving_time: 1505,
      },
    ],
    eventRules,
    "first",
  );

  expect(preview.outcome.status).toBe("would_need_review");
  expect(preview.outcome.source).toBe("strava");
  expect(preview.outcome.reviewCategory).toBe("multiple_possible_activities");
  expect(preview.outcome.reviewReason).toBe("Multiple possible activities found");
});

test("previewRealStravaMatch reports missing when no activity is available", () => {
  const preview = previewRealStravaMatch([], eventRules, "first");

  expect(preview.outcome.status).toBe("would_be_missing");
  expect(preview.outcome.source).toBe("none");
  expect(preview.outcome.reviewCategory).toBe("missing_activity");
  expect(preview.outcome.reviewReason).toBe("No usable activity found");
});

test.each([
  ["private", { private: true }],
  ["unusable visibility", { visibility: "only_me" }],
])(
  "previewRealStravaMatch reports ineligible for %s activity visibility",
  (_visibilityCase, activityPatch) => {
    const preview = previewRealStravaMatch(
      [{ ...cleanActivity, ...activityPatch }],
      eventRules,
      "first",
    );

    expect(preview.outcome.status).toBe("ineligible");
    expect(preview.outcome.source).toBe("none");
    expect(preview.outcome.reviewCategory).toBe(
      "private_or_unusable_visibility",
    );
    expect(preview.outcome.reviewReason).toBe(
      "No eligible visible activity found",
    );
  },
);

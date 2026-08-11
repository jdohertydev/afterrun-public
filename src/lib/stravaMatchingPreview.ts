import { MOVING_TIME_REVIEW_THRESHOLD_SECONDS } from "@/data/mockMatching";
import type { SanitizedStravaActivitySummary } from "@/lib/stravaTypes";

export const LOCAL_PREVIEW_TIMEZONE = "Europe/Madrid";

const USABLE_VISIBILITY_VALUES = new Set(["followers_only", "everyone"]);

export type StravaMatchingPreviewCheck = "first" | "second";

export type StravaMatchingPreviewEventRules = {
  id: string;
  name: string;
  event_date: string;
  expected_distance_km: number;
  distance_tolerance_km: number;
  scheduled_start_time: string;
  start_window_before_minutes: number;
  start_window_after_minutes: number;
  first_check_time: string;
  second_check_time: string;
};

export type StravaMatchingReviewCategory =
  | "event_window_unavailable"
  | "wrong_activity_type"
  | "start_time_missing"
  | "start_outside_window"
  | "distance_missing"
  | "distance_outside_tolerance"
  | "elapsed_time_missing"
  | "elapsed_moving_difference"
  | "manual_activity"
  | "multiple_possible_activities"
  | "private_or_unusable_visibility"
  | "missing_activity"
  | null;

export type StravaMatchingPreviewOutcome = {
  status:
    | "would_match"
    | "would_need_review"
    | "would_be_missing"
    | "ineligible";
  source: "strava" | "none";
  elapsedTimeSeconds: number | null;
  reviewCategory: StravaMatchingReviewCategory;
  reviewReason: string | null;
  explanation: string;
};

export type StravaMatchingPreviewResult = {
  check: StravaMatchingPreviewCheck;
  outcome: StravaMatchingPreviewOutcome;
  matchedActivity: SanitizedStravaActivitySummary | null;
  candidateCount: number;
  ineligibleCount: number;
  reviewCandidateCount: number;
  ineligibleReasons: string[];
};

type ClassifiedActivity = {
  activity: SanitizedStravaActivitySummary;
  reviewCategory: StravaMatchingReviewCategory;
  reviewReason: string | null;
  explanation: string | null;
};

function parseDateParts(value: string) {
  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) {
    return null;
  }

  return { year, month, day };
}

function parseTimeParts(value: string) {
  const [hours, minutes, seconds = 0] = value.split(":").map(Number);

  if (
    !Number.isFinite(hours) ||
    !Number.isFinite(minutes) ||
    !Number.isFinite(seconds)
  ) {
    return null;
  }

  return { hours, minutes, seconds };
}

function getTimeZoneOffsetMs(timeZone: string, date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const partValue = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);
  const localTimeAsUtc = Date.UTC(
    partValue("year"),
    partValue("month") - 1,
    partValue("day"),
    partValue("hour"),
    partValue("minute"),
    partValue("second"),
  );

  return localTimeAsUtc - date.getTime();
}

function localPreviewTimeToUtcMs(dateValue: string, timeValue: string) {
  const dateParts = parseDateParts(dateValue);
  const timeParts = parseTimeParts(timeValue);

  if (!dateParts || !timeParts) {
    return null;
  }

  const utcGuess = Date.UTC(
    dateParts.year,
    dateParts.month - 1,
    dateParts.day,
    timeParts.hours,
    timeParts.minutes,
    timeParts.seconds,
  );
  const offsetMs = getTimeZoneOffsetMs(
    LOCAL_PREVIEW_TIMEZONE,
    new Date(utcGuess),
  );

  return utcGuess - offsetMs;
}

function getEventStartWindowMs(event: StravaMatchingPreviewEventRules) {
  // The public demo keeps the original local-preview rule: event times are
  // interpreted in one configured timezone rather than fetched from a service.
  const scheduledStartMs = localPreviewTimeToUtcMs(
    event.event_date,
    event.scheduled_start_time,
  );

  if (scheduledStartMs === null) {
    return null;
  }

  return {
    startMs: scheduledStartMs - event.start_window_before_minutes * 60 * 1000,
    endMs: scheduledStartMs + event.start_window_after_minutes * 60 * 1000,
  };
}

function isWithinInclusiveRange(value: number, start: number, end: number) {
  return value >= start && value <= end;
}

function isWithinDistanceTolerance(
  distanceMeters: number,
  expectedDistanceKm: number,
  distanceToleranceKm: number,
) {
  const expectedDistanceMeters = expectedDistanceKm * 1000;
  const toleranceMeters = distanceToleranceKm * 1000;

  return Math.abs(distanceMeters - expectedDistanceMeters) <= toleranceMeters;
}

function hasSignificantElapsedMovingDifference(
  elapsedTimeSeconds: number,
  movingTimeSeconds: number | null,
) {
  if (movingTimeSeconds === null) {
    return false;
  }

  return (
    Math.abs(elapsedTimeSeconds - movingTimeSeconds) >
    MOVING_TIME_REVIEW_THRESHOLD_SECONDS
  );
}

function getIneligibleReason(activity: SanitizedStravaActivitySummary) {
  if (activity.private === true) {
    return "Activity is private.";
  }

  if (
    activity.visibility === null ||
    !USABLE_VISIBILITY_VALUES.has(activity.visibility)
  ) {
    return "Activity visibility is not usable for automatic matching.";
  }

  return null;
}

function getReviewClassification(
  activity: SanitizedStravaActivitySummary,
  event: StravaMatchingPreviewEventRules,
  eventWindow: { startMs: number; endMs: number },
): ClassifiedActivity {
  const startMs =
    activity.start_date === null ? Number.NaN : new Date(activity.start_date).getTime();
  const isStartReadable = Number.isFinite(startMs);
  const isStartWithinWindow =
    isStartReadable &&
    isWithinInclusiveRange(startMs, eventWindow.startMs, eventWindow.endMs);
  const isDistanceWithinTolerance =
    activity.distance !== null &&
    isWithinDistanceTolerance(
      activity.distance,
      event.expected_distance_km,
      event.distance_tolerance_km,
    );

  if (activity.manual === true) {
    return {
      activity,
      reviewCategory: "manual_activity",
      reviewReason: "Manual Strava activity requires organiser review.",
      explanation:
        "The activity was manually entered on Strava, so it requires organiser review before it can be accepted.",
    };
  }

  if (activity.sport_type === null) {
    return {
      activity,
      reviewCategory: "wrong_activity_type",
      reviewReason: "Activity sport type is missing",
      explanation:
        "The activity has usable visibility, but Strava did not provide a sport type, so it should not be silently accepted.",
    };
  }

  if (
    activity.type !== null &&
    activity.sport_type !== activity.type &&
    activity.sport_type !== "Run"
  ) {
    return {
      activity,
      reviewCategory: "wrong_activity_type",
      reviewReason: "Activity type fields need review",
      explanation:
        "The activity has usable visibility, but sport_type and type do not agree with the initial Run-only preview rule.",
    };
  }

  if (activity.sport_type !== "Run") {
    return {
      activity,
      reviewCategory: "wrong_activity_type",
      reviewReason: "Activity sport type is not Run",
      explanation:
        "The activity has usable visibility, but this preview only auto-accepts sport_type = Run. TrailRun and VirtualRun need an explicit later decision.",
    };
  }

  if (activity.type !== null && activity.type !== "Run") {
    return {
      activity,
      reviewCategory: "wrong_activity_type",
      reviewReason: "Activity type fields need review",
      explanation:
        "The activity has sport_type = Run, but the secondary type field does not match Run, so it should be reviewed rather than silently accepted.",
    };
  }

  if (!isStartReadable) {
    return {
      activity,
      reviewCategory: "start_time_missing",
      reviewReason: "Activity start time is missing",
      explanation:
        "The activity is otherwise visible to AfterRun, but it does not have a usable UTC start time for preview matching.",
    };
  }

  if (!isStartWithinWindow) {
    return {
      activity,
      reviewCategory: "start_outside_window",
      reviewReason: "Activity started outside the expected window",
      explanation:
        "The activity is a Run, but its UTC start time falls outside the local preview event start window.",
    };
  }

  if (activity.distance === null) {
    return {
      activity,
      reviewCategory: "distance_missing",
      reviewReason: "Activity distance is missing",
      explanation:
        "The activity is a Run and started inside the preview window, but it does not have a usable distance.",
    };
  }

  if (!isDistanceWithinTolerance) {
    return {
      activity,
      reviewCategory: "distance_outside_tolerance",
      reviewReason: "Distance outside expected range",
      explanation:
        "The activity is a Run and started inside the preview window, but its distance is outside the event tolerance.",
    };
  }

  if (activity.elapsed_time === null) {
    return {
      activity,
      reviewCategory: "elapsed_time_missing",
      reviewReason: "Elapsed time is missing",
      explanation:
        "The activity is otherwise plausible, but Strava did not provide elapsed_time, which is the preview result basis.",
    };
  }

  if (
    hasSignificantElapsedMovingDifference(
      activity.elapsed_time,
      activity.moving_time,
    )
  ) {
    return {
      activity,
      reviewCategory: "elapsed_moving_difference",
      reviewReason: "Elapsed time and moving time differ significantly.",
      explanation:
        "Elapsed time remains the preview result basis, but the moving-time difference should be reviewed neutrally before accepting the activity.",
    };
  }

  return {
    activity,
    reviewCategory: null,
    reviewReason: null,
    explanation: null,
  };
}

function uniqueValues(values: string[]) {
  return [...new Set(values)];
}

export function previewRealStravaMatch(
  activities: SanitizedStravaActivitySummary[],
  event: StravaMatchingPreviewEventRules,
  check: StravaMatchingPreviewCheck,
): StravaMatchingPreviewResult {
  const eventWindow = getEventStartWindowMs(event);

  if (!eventWindow) {
    return {
      check,
      outcome: {
        status: "would_need_review",
        source: "none",
        elapsedTimeSeconds: null,
        reviewCategory: "event_window_unavailable",
        reviewReason: "Event start window could not be calculated",
        explanation:
          "The local preview could not calculate the event start window from the seeded event date and scheduled start time.",
      },
      matchedActivity: null,
      candidateCount: 0,
      ineligibleCount: 0,
      reviewCandidateCount: 0,
      ineligibleReasons: [],
    };
  }

  const ineligibleReasons: string[] = [];
  const reviewCandidates: ClassifiedActivity[] = [];
  const cleanCandidates: SanitizedStravaActivitySummary[] = [];

  for (const activity of activities) {
    const ineligibleReason = getIneligibleReason(activity);

    if (ineligibleReason) {
      ineligibleReasons.push(ineligibleReason);
      continue;
    }

    const classification = getReviewClassification(activity, event, eventWindow);

    if (classification.reviewReason) {
      reviewCandidates.push(classification);
      continue;
    }

    cleanCandidates.push(activity);
  }

  if (cleanCandidates.length > 1) {
    return {
      check,
      outcome: {
        status: "would_need_review",
        source: "strava",
        elapsedTimeSeconds: null,
        reviewCategory: "multiple_possible_activities",
        reviewReason: "Multiple possible activities found",
        explanation:
          "More than one clean plausible activity was found, so this preview should not choose a result automatically.",
      },
      matchedActivity: null,
      candidateCount: cleanCandidates.length,
      ineligibleCount: ineligibleReasons.length,
      reviewCandidateCount: reviewCandidates.length,
      ineligibleReasons: uniqueValues(ineligibleReasons),
    };
  }

  if (cleanCandidates.length === 1) {
    const matchedActivity = cleanCandidates[0];

    return {
      check,
      outcome: {
        status: "would_match",
        source: "strava",
        elapsedTimeSeconds: matchedActivity.elapsed_time,
        reviewCategory: null,
        reviewReason: null,
        explanation:
          "One visible Run matched the local preview start window and distance tolerance. Elapsed time is the preview result time.",
      },
      matchedActivity,
      candidateCount: cleanCandidates.length,
      ineligibleCount: ineligibleReasons.length,
      reviewCandidateCount: reviewCandidates.length,
      ineligibleReasons: uniqueValues(ineligibleReasons),
    };
  }

  if (reviewCandidates.length > 0) {
    const reviewCandidate = reviewCandidates[0];

    return {
      check,
      outcome: {
        status: "would_need_review",
        source: "strava",
        elapsedTimeSeconds: reviewCandidate.activity.elapsed_time,
        reviewCategory: reviewCandidate.reviewCategory,
        reviewReason: reviewCandidate.reviewReason,
        explanation:
          reviewCandidate.explanation ??
          "A visible activity was found, but it needs review before it could be accepted.",
      },
      matchedActivity: reviewCandidate.activity,
      candidateCount: cleanCandidates.length,
      ineligibleCount: ineligibleReasons.length,
      reviewCandidateCount: reviewCandidates.length,
      ineligibleReasons: uniqueValues(ineligibleReasons),
    };
  }

  if (ineligibleReasons.length > 0) {
    return {
      check,
      outcome: {
        status: "ineligible",
        source: "none",
        elapsedTimeSeconds: null,
        reviewCategory: "private_or_unusable_visibility",
        reviewReason: "No eligible visible activity found",
        explanation:
          "The preview saw activity information, but private or unusable visibility means it should not be automatically matched.",
      },
      matchedActivity: null,
      candidateCount: 0,
      ineligibleCount: ineligibleReasons.length,
      reviewCandidateCount: 0,
      ineligibleReasons: uniqueValues(ineligibleReasons),
    };
  }

  return {
    check,
    outcome: {
      status: "would_be_missing",
      source: "none",
      elapsedTimeSeconds: null,
      reviewCategory: "missing_activity",
      reviewReason: "No usable activity found",
      explanation:
        "No visible activity from the recent sanitized Strava response matched the local preview rules.",
    },
    matchedActivity: null,
    candidateCount: 0,
    ineligibleCount: 0,
    reviewCandidateCount: 0,
    ineligibleReasons: [],
  };
}

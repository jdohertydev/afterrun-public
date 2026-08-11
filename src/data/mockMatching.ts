export type MockEvent = {
  id: string;
  name: string;
  expectedDistanceKm: number;
  distanceToleranceKm: number;
  scheduledStartTime: string;
  acceptedStartWindowStart: string;
  acceptedStartWindowEnd: string;
  stravaSyncDeadline: string;
  firstCheckTime: string;
  secondCheckTime: string;
};

export type MockParticipant = {
  id: string;
  eventId: MockEvent["id"];
  firstName: string;
  lastName: string;
};

export type MockStravaActivity = {
  id: string;
  participantId: MockParticipant["id"];
  eventId: MockEvent["id"];
  mockStravaActivityId: string;
  activityType: "run" | "ride" | "walk";
  startTime: string;
  distanceKm: number;
  elapsedTimeSeconds: number;
  movingTimeSeconds: number;
  uploadedAt: string;
  sourceLabel: string;
};

export type MockMatchOutcome = {
  status:
    | "matched"
    | "needs_review"
    | "missing"
    | "pending"
    | "removed_from_results";
  source: "strava" | "manual" | "none";
  elapsedTimeSeconds: number | null;
  reviewReason: string | null;
  explanation: string;
};

export type MockRankableOutcome = {
  participantName: string;
  outcome: MockMatchOutcome;
};

export type MockRankedResultPreview = {
  position: number;
  participantName: string;
  source: MockMatchOutcome["source"];
  elapsedTimeSeconds: number;
};

export type MockExcludedRankedResultPreview = {
  participantName: string;
  status: MockMatchOutcome["status"];
  source: MockMatchOutcome["source"];
  reason: string;
};

export const MOVING_TIME_REVIEW_THRESHOLD_SECONDS = 60;

export const cleanPathMockEvent: MockEvent = {
  id: "synthetic-community-5k",
  name: "Synthetic Community 5K",
  expectedDistanceKm: 5,
  distanceToleranceKm: 0.15,
  scheduledStartTime: "2026-06-06T09:00:00+02:00",
  acceptedStartWindowStart: "2026-06-06T08:45:00+02:00",
  acceptedStartWindowEnd: "2026-06-06T09:30:00+02:00",
  stravaSyncDeadline: "2026-06-06T12:00:00+02:00",
  firstCheckTime: "2026-06-06T12:00:00+02:00",
  secondCheckTime: "2026-06-06T13:00:00+02:00",
};

export const cleanPathMockParticipant: MockParticipant = {
  id: "runner-riley-demo",
  eventId: cleanPathMockEvent.id,
  firstName: "Riley",
  lastName: "Demo",
};

export const cleanPathMockActivities: MockStravaActivity[] = [
  {
    id: "mock-activity-riley-clean-5k",
    participantId: cleanPathMockParticipant.id,
    eventId: cleanPathMockEvent.id,
    mockStravaActivityId: "mock-strava-activity-clean-5k",
    activityType: "run",
    startTime: "2026-06-06T09:02:00+02:00",
    distanceKm: 5.03,
    elapsedTimeSeconds: 1482,
    movingTimeSeconds: 1476,
    uploadedAt: "2026-06-06T10:05:00+02:00",
    sourceLabel: "Mock Strava clean-path run",
  },
];

export const elapsedMovingDifferenceMockActivities: MockStravaActivity[] = [
  {
    id: "mock-activity-riley-elapsed-moving-review-5k",
    participantId: cleanPathMockParticipant.id,
    eventId: cleanPathMockEvent.id,
    mockStravaActivityId: "mock-strava-activity-elapsed-moving-review-5k",
    activityType: "run",
    startTime: "2026-06-06T09:04:00+02:00",
    distanceKm: 5.02,
    elapsedTimeSeconds: 1800,
    movingTimeSeconds: 1480,
    uploadedAt: "2026-06-06T10:10:00+02:00",
    sourceLabel: "Mock Strava elapsed/moving-time review run",
  },
];

export const distanceOutsideToleranceMockActivities: MockStravaActivity[] = [
  {
    id: "mock-activity-riley-distance-review-5k",
    participantId: cleanPathMockParticipant.id,
    eventId: cleanPathMockEvent.id,
    mockStravaActivityId: "mock-strava-activity-distance-review-5k",
    activityType: "run",
    startTime: "2026-06-06T09:03:00+02:00",
    distanceKm: 4.7,
    elapsedTimeSeconds: 1495,
    movingTimeSeconds: 1490,
    uploadedAt: "2026-06-06T10:08:00+02:00",
    sourceLabel: "Mock Strava distance review run",
  },
];

export const startOutsideWindowMockActivities: MockStravaActivity[] = [
  {
    id: "mock-activity-riley-start-window-review-5k",
    participantId: cleanPathMockParticipant.id,
    eventId: cleanPathMockEvent.id,
    mockStravaActivityId: "mock-strava-activity-start-window-review-5k",
    activityType: "run",
    startTime: "2026-06-06T09:45:00+02:00",
    distanceKm: 5.01,
    elapsedTimeSeconds: 1510,
    movingTimeSeconds: 1506,
    uploadedAt: "2026-06-06T10:12:00+02:00",
    sourceLabel: "Mock Strava start-window review run",
  },
];

export const wrongActivityTypeMockActivities: MockStravaActivity[] = [
  {
    id: "mock-activity-riley-activity-type-review-5k",
    participantId: cleanPathMockParticipant.id,
    eventId: cleanPathMockEvent.id,
    mockStravaActivityId: "mock-strava-activity-type-review-5k",
    activityType: "ride",
    startTime: "2026-06-06T09:05:00+02:00",
    distanceKm: 5.04,
    elapsedTimeSeconds: 1468,
    movingTimeSeconds: 1462,
    uploadedAt: "2026-06-06T10:14:00+02:00",
    sourceLabel: "Mock Strava activity-type review activity",
  },
];

export const missingActivityMockActivities: MockStravaActivity[] = [];

export const delayedUploadMockActivities: MockStravaActivity[] = [
  {
    id: "mock-activity-riley-delayed-upload-5k",
    participantId: cleanPathMockParticipant.id,
    eventId: cleanPathMockEvent.id,
    mockStravaActivityId: "mock-strava-activity-delayed-upload-5k",
    activityType: "run",
    startTime: "2026-06-06T09:06:00+02:00",
    distanceKm: 5.05,
    elapsedTimeSeconds: 1502,
    movingTimeSeconds: 1498,
    uploadedAt: "2026-06-06T12:35:00+02:00",
    sourceLabel: "Mock Strava delayed-upload run",
  },
];

export const multipleActivitiesMockActivities: MockStravaActivity[] = [
  {
    id: "mock-activity-riley-multiple-activity-a-5k",
    participantId: cleanPathMockParticipant.id,
    eventId: cleanPathMockEvent.id,
    mockStravaActivityId: "mock-strava-multiple-activity-a-5k",
    activityType: "run",
    startTime: "2026-06-06T09:01:00+02:00",
    distanceKm: 5.02,
    elapsedTimeSeconds: 1505,
    movingTimeSeconds: 1498,
    uploadedAt: "2026-06-06T10:10:00+02:00",
    sourceLabel: "Mock Strava multiple possible activity A",
  },
  {
    id: "mock-activity-riley-multiple-activity-b-5k",
    participantId: cleanPathMockParticipant.id,
    eventId: cleanPathMockEvent.id,
    mockStravaActivityId: "mock-strava-multiple-activity-b-5k",
    activityType: "run",
    startTime: "2026-06-06T09:08:00+02:00",
    distanceKm: 5.04,
    elapsedTimeSeconds: 1520,
    movingTimeSeconds: 1512,
    uploadedAt: "2026-06-06T10:20:00+02:00",
    sourceLabel: "Mock Strava multiple possible activity B",
  },
];

export const afterSecondCheckMockActivities: MockStravaActivity[] = [
  {
    id: "mock-activity-riley-after-second-check-5k",
    participantId: cleanPathMockParticipant.id,
    eventId: cleanPathMockEvent.id,
    mockStravaActivityId: "mock-strava-after-second-check-5k",
    activityType: "run",
    startTime: "2026-06-06T09:07:00+02:00",
    distanceKm: 5.04,
    elapsedTimeSeconds: 1518,
    movingTimeSeconds: 1514,
    uploadedAt: "2026-06-06T13:20:00+02:00",
    sourceLabel: "Mock Strava activity after second check",
  },
];

const toTime = (value: string) => new Date(value).getTime();

const isWithinInclusiveRange = (
  value: string,
  rangeStart: string,
  rangeEnd: string,
) => {
  const time = toTime(value);

  return time >= toTime(rangeStart) && time <= toTime(rangeEnd);
};

const isWithinDistanceTolerance = (
  distanceKm: number,
  expectedDistanceKm: number,
  toleranceKm: number,
) => Math.abs(distanceKm - expectedDistanceKm) <= toleranceKm;

const hasSignificantElapsedMovingDifference = (
  elapsedTimeSeconds: number,
  movingTimeSeconds: number,
) =>
  Math.abs(elapsedTimeSeconds - movingTimeSeconds) >
  MOVING_TIME_REVIEW_THRESHOLD_SECONDS;

export function previewMockMatch(
  event: MockEvent,
  participant: MockParticipant,
  activities: MockStravaActivity[],
  checkTime = event.firstCheckTime,
): MockMatchOutcome {
  const candidateActivities = activities.filter(
    (activity) =>
      activity.eventId === event.id &&
      activity.participantId === participant.id &&
      toTime(activity.uploadedAt) <= toTime(checkTime),
  );

  const cleanCandidateActivities = candidateActivities.filter(
    (activity) =>
      activity.activityType === "run" &&
      isWithinInclusiveRange(
        activity.startTime,
        event.acceptedStartWindowStart,
        event.acceptedStartWindowEnd,
      ) &&
      isWithinDistanceTolerance(
        activity.distanceKm,
        event.expectedDistanceKm,
        event.distanceToleranceKm,
      ) &&
      !hasSignificantElapsedMovingDifference(
        activity.elapsedTimeSeconds,
        activity.movingTimeSeconds,
      ),
  );

  if (cleanCandidateActivities.length > 1) {
    return {
      status: "needs_review",
      source: "strava",
      elapsedTimeSeconds: null,
      reviewReason: "Multiple possible activities found",
      explanation:
        "More than one plausible mock activity was found for the timed runner, so the organiser needs to review which activity, if any, should count.",
    };
  }

  const candidateActivity =
    cleanCandidateActivities[0] ?? candidateActivities[0];

  if (!candidateActivity) {
    return {
      status: "missing",
      source: "none",
      elapsedTimeSeconds: null,
      reviewReason: "No matching mock activity found",
      explanation:
        "No usable mock activity was found for the timed runner by the first check.",
    };
  }

  const isStartWithinWindow = isWithinInclusiveRange(
    candidateActivity.startTime,
    event.acceptedStartWindowStart,
    event.acceptedStartWindowEnd,
  );
  const isDistanceWithinTolerance = isWithinDistanceTolerance(
    candidateActivity.distanceKm,
    event.expectedDistanceKm,
    event.distanceToleranceKm,
  );

  if (
    candidateActivity.activityType !== "run" &&
    isStartWithinWindow &&
    isDistanceWithinTolerance
  ) {
    return {
      status: "needs_review",
      source: "strava",
      elapsedTimeSeconds: candidateActivity.elapsedTimeSeconds,
      reviewReason: "Activity type is not a run",
      explanation:
        "Mock activity was found for the timed runner, but it was not recorded as a run, so it needs organiser review.",
    };
  }

  if (!isStartWithinWindow && isDistanceWithinTolerance) {
    return {
      status: "needs_review",
      source: "strava",
      elapsedTimeSeconds: candidateActivity.elapsedTimeSeconds,
      reviewReason: "Activity started outside the expected window",
      explanation:
        "Mock activity was a run and its distance was plausible, but it started outside the accepted event start window, so it needs organiser review.",
    };
  }

  if (!isDistanceWithinTolerance) {
    return {
      status: "needs_review",
      source: "strava",
      elapsedTimeSeconds: candidateActivity.elapsedTimeSeconds,
      reviewReason: "Distance outside expected range",
      explanation:
        "Mock activity was a run and started inside the accepted window, but its distance was outside the expected event tolerance, so it needs organiser review.",
    };
  }

  if (
    hasSignificantElapsedMovingDifference(
      candidateActivity.elapsedTimeSeconds,
      candidateActivity.movingTimeSeconds,
    )
  ) {
    return {
      status: "needs_review",
      source: "strava",
      elapsedTimeSeconds: candidateActivity.elapsedTimeSeconds,
      reviewReason: "Elapsed time and moving time differ significantly",
      explanation:
        "Elapsed time is still the preview result basis, but this result needs organiser review because the difference from moving time may reflect pause, auto-pause, stopped time, GPS/device behaviour, or Strava calculation behaviour.",
    };
  }

  return {
    status: "matched",
    source: "strava",
    elapsedTimeSeconds: candidateActivity.elapsedTimeSeconds,
    reviewReason: null,
    explanation:
      "Mock run matched the participant, activity type, accepted start window, distance tolerance, and first check deadline. Elapsed time is used as the preview result time.",
  };
}

export const cleanPathMatchPreview = previewMockMatch(
  cleanPathMockEvent,
  cleanPathMockParticipant,
  cleanPathMockActivities,
);

export const elapsedMovingDifferencePreview = previewMockMatch(
  cleanPathMockEvent,
  cleanPathMockParticipant,
  elapsedMovingDifferenceMockActivities,
);

export const distanceOutsideTolerancePreview = previewMockMatch(
  cleanPathMockEvent,
  cleanPathMockParticipant,
  distanceOutsideToleranceMockActivities,
);

export const startOutsideWindowPreview = previewMockMatch(
  cleanPathMockEvent,
  cleanPathMockParticipant,
  startOutsideWindowMockActivities,
);

export const wrongActivityTypePreview = previewMockMatch(
  cleanPathMockEvent,
  cleanPathMockParticipant,
  wrongActivityTypeMockActivities,
);

export const missingActivityPreview = previewMockMatch(
  cleanPathMockEvent,
  cleanPathMockParticipant,
  missingActivityMockActivities,
);

export const delayedUploadFirstCheckPreview: MockMatchOutcome = {
  ...previewMockMatch(
    cleanPathMockEvent,
    cleanPathMockParticipant,
    delayedUploadMockActivities,
    cleanPathMockEvent.firstCheckTime,
  ),
  reviewReason: "No matching mock activity available by this check",
  explanation:
    "No usable mock activity was available by the first check. AfterRun will check once more one hour later.",
};

export const delayedUploadSecondCheckPreview: MockMatchOutcome = {
  ...previewMockMatch(
    cleanPathMockEvent,
    cleanPathMockParticipant,
    delayedUploadMockActivities,
    cleanPathMockEvent.secondCheckTime,
  ),
  explanation:
    "Mock run was available by the second check and matched the participant, activity type, accepted start window, and distance tolerance. Elapsed time is used as the preview result time.",
};

export const multipleActivitiesPreview = previewMockMatch(
  cleanPathMockEvent,
  cleanPathMockParticipant,
  multipleActivitiesMockActivities,
);

export const afterSecondCheckPreview: MockMatchOutcome = {
  ...previewMockMatch(
    cleanPathMockEvent,
    cleanPathMockParticipant,
    afterSecondCheckMockActivities,
    cleanPathMockEvent.secondCheckTime,
  ),
  reviewReason: "No matching mock activity available by the second check",
  explanation:
    "The mock run was not available by the second check, so it would not be automatically matched in the normal delayed-check workflow.",
};

export const manualFallbackPreview: MockMatchOutcome = {
  status: "matched",
  source: "manual",
  elapsedTimeSeconds: 1545,
  reviewReason: null,
  explanation:
    "This represents a future organiser-accepted manual fallback result. It can be ranked because the organiser has accepted it, while Strava remains the preferred route.",
};

export const removedFromResultsPreview: MockMatchOutcome = {
  status: "removed_from_results",
  source: "none",
  elapsedTimeSeconds: null,
  reviewReason: "Participant removed from results",
  explanation:
    "This participant/result is excluded from rankings and result display. This is a neutral local preview state, not organiser action tooling.",
};

export const alexExampleMatchedPreview: MockMatchOutcome = {
  status: "matched",
  source: "strava",
  elapsedTimeSeconds: 1620,
  reviewReason: null,
  explanation:
    "Additional local matched preview runner used only to demonstrate ranking order.",
};

export function buildRankedResultsPreview(
  outcomes: MockRankableOutcome[],
): MockRankedResultPreview[] {
  return [...outcomes]
    .filter(
      (item) =>
        item.outcome.status === "matched" &&
        item.outcome.elapsedTimeSeconds !== null,
    )
    .sort(
      (first, second) =>
        first.outcome.elapsedTimeSeconds! - second.outcome.elapsedTimeSeconds!,
    )
    .map((item, index) => ({
      position: index + 1,
      participantName: item.participantName,
      source: item.outcome.source,
      elapsedTimeSeconds: item.outcome.elapsedTimeSeconds!,
    }));
}

export function buildExcludedRankedResultsPreview(
  outcomes: MockRankableOutcome[],
): MockExcludedRankedResultPreview[] {
  return outcomes
    .filter(
      (item) =>
        item.outcome.status !== "matched" ||
        item.outcome.elapsedTimeSeconds === null,
    )
    .map((item) => ({
      participantName: item.participantName,
      status: item.outcome.status,
      source: item.outcome.source,
      reason: item.outcome.reviewReason ?? item.outcome.explanation,
    }));
}

const rankedResultsPreviewOutcomes: MockRankableOutcome[] = [
  {
    participantName: "Riley Demo",
    outcome: cleanPathMatchPreview,
  },
  {
    participantName: "Mina Manual",
    outcome: manualFallbackPreview,
  },
  {
    participantName: "Kai Example",
    outcome: alexExampleMatchedPreview,
  },
  {
    participantName: "Riley Demo",
    outcome: elapsedMovingDifferencePreview,
  },
  {
    participantName: "Riley Demo",
    outcome: distanceOutsideTolerancePreview,
  },
  {
    participantName: "Riley Demo",
    outcome: startOutsideWindowPreview,
  },
  {
    participantName: "Riley Demo",
    outcome: wrongActivityTypePreview,
  },
  {
    participantName: "Riley Demo",
    outcome: multipleActivitiesPreview,
  },
  {
    participantName: "Riley Demo",
    outcome: missingActivityPreview,
  },
  {
    participantName: "Riley Demo",
    outcome: afterSecondCheckPreview,
  },
  {
    participantName: "Riley Demo",
    outcome: removedFromResultsPreview,
  },
];

export const rankedResultsPreview = buildRankedResultsPreview(
  rankedResultsPreviewOutcomes,
);

export const excludedRankedResultsPreview = buildExcludedRankedResultsPreview(
  rankedResultsPreviewOutcomes,
);

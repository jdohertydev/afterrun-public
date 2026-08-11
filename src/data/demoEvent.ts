export type ParticipantType = "timed" | "untimed";

export type ParticipantStatus =
  | "registered"
  | "opted_in"
  | "consent_given"
  | "social_only"
  | "withdrawn";

export type MatchStatus =
  | "matched"
  | "needs_review"
  | "missing";

export type ResultSource = "strava" | "manual" | "none";

export type DemoParticipant = {
  id: string;
  name: string;
  participantType: ParticipantType;
  status: ParticipantStatus;
  consentGiven: boolean;
  category?: string;
  club?: string;
};

export type DemoResult = {
  id: string;
  participantId: DemoParticipant["id"];
  position?: number;
  time?: string;
  status: MatchStatus;
  source: ResultSource;
  reviewNote?: string;
};

export type DemoEvent = {
  id: string;
  name: string;
  date: string;
  location: string;
  routeDescription: string;
  expectedDistanceKm: number;
  distanceToleranceKm: number;
  scheduledStartTime: string;
  uploadDeadline: string;
  firstCheckTime: string;
  secondCheckTime: string;
  resultsVisibility: "private_export_first";
  organiserNotes: string;
  participationModel: "honour_system";
  resultsTiming: "delayed";
  participants: DemoParticipant[];
  draftResults: DemoResult[];
};

export const demoEvent: DemoEvent = {
  id: "afterrun-spring-5k-2026",
  name: "AfterRun Spring 5K Community Run",
  date: "2026-05-30",
  location: "Riverside Park, Bristol",
  routeDescription:
    "Two clockwise laps of the riverside path, starting and finishing by the cafe entrance.",
  expectedDistanceKm: 5,
  distanceToleranceKm: 0.15,
  scheduledStartTime: "2026-05-30T09:00:00+01:00",
  uploadDeadline: "2026-05-30T11:00:00+01:00",
  firstCheckTime: "2026-05-30T11:00:00+01:00",
  secondCheckTime: "2026-05-30T12:00:00+01:00",
  resultsVisibility: "private_export_first",
  organiserNotes:
    "Informal community run using sample activity data. Timed runners opt in to optional results and take part on an honour-system basis; untimed runners join socially and are not included in results.",
  participationModel: "honour_system",
  resultsTiming: "delayed",
  participants: [
    {
      id: "runner-amelia-hughes",
      name: "Amelia Hughes",
      participantType: "timed",
      status: "consent_given",
      consentGiven: true,
      category: "Senior",
      club: "Harbourside Harriers",
    },
    {
      id: "runner-ben-carter",
      name: "Ben Carter",
      participantType: "timed",
      status: "consent_given",
      consentGiven: true,
      category: "Senior",
      club: "North Road Runners",
    },
    {
      id: "runner-cerys-evans",
      name: "Cerys Evans",
      participantType: "timed",
      status: "consent_given",
      consentGiven: true,
      category: "Veteran",
    },
    {
      id: "runner-daniel-morris",
      name: "Daniel Morris",
      participantType: "timed",
      status: "consent_given",
      consentGiven: true,
      category: "Senior",
      club: "Riverside Joggers",
    },
    {
      id: "runner-maya-thompson",
      name: "Maya Thompson",
      participantType: "timed",
      status: "consent_given",
      consentGiven: true,
      category: "Senior",
      club: "Harbourside Harriers",
    },
    {
      id: "runner-noah-brooks",
      name: "Noah Brooks",
      participantType: "timed",
      status: "consent_given",
      consentGiven: true,
      category: "Veteran",
      club: "North Road Runners",
    },
    {
      id: "runner-iris-walker",
      name: "Iris Walker",
      participantType: "timed",
      status: "consent_given",
      consentGiven: true,
      category: "Senior",
    },
    {
      id: "runner-owen-price",
      name: "Owen Price",
      participantType: "timed",
      status: "consent_given",
      consentGiven: true,
      category: "Senior",
      club: "Riverside Joggers",
    },
    {
      id: "runner-priya-shah",
      name: "Priya Shah",
      participantType: "timed",
      status: "consent_given",
      consentGiven: true,
      category: "Veteran",
      club: "Harbourside Harriers",
    },
    {
      id: "runner-sam-wilson",
      name: "Sam Wilson",
      participantType: "timed",
      status: "consent_given",
      consentGiven: true,
      category: "Senior",
    },
  ],
  draftResults: [
    {
      id: "result-amelia-hughes",
      participantId: "runner-amelia-hughes",
      position: 1,
      time: "00:21:34",
      status: "matched",
      source: "strava",
    },
    {
      id: "result-maya-thompson",
      participantId: "runner-maya-thompson",
      position: 2,
      time: "00:22:02",
      status: "matched",
      source: "strava",
    },
    {
      id: "result-daniel-morris",
      participantId: "runner-daniel-morris",
      position: 3,
      time: "00:23:41",
      status: "matched",
      source: "strava",
    },
    {
      id: "result-noah-brooks",
      participantId: "runner-noah-brooks",
      position: 4,
      time: "00:24:10",
      status: "matched",
      source: "strava",
    },
    {
      id: "result-priya-shah",
      participantId: "runner-priya-shah",
      position: 6,
      time: "00:25:40",
      status: "matched",
      source: "strava",
    },
    {
      id: "result-sam-wilson",
      participantId: "runner-sam-wilson",
      position: 7,
      time: "00:26:15",
      status: "matched",
      source: "strava",
    },
    {
      id: "result-iris-walker",
      participantId: "runner-iris-walker",
      position: 5,
      time: "00:24:55",
      status: "matched",
      source: "strava",
    },
    {
      id: "result-ben-carter",
      participantId: "runner-ben-carter",
      time: "00:22:08",
      status: "needs_review",
      source: "strava",
      reviewNote:
        "Sample activity distance is just outside tolerance and needs organiser review.",
    },
    {
      id: "result-owen-price",
      participantId: "runner-owen-price",
      time: "00:25:02",
      status: "needs_review",
      source: "strava",
      reviewNote:
        "Sample activity started late and needs organiser review before acceptance.",
    },
    {
      id: "result-cerys-evans",
      participantId: "runner-cerys-evans",
      status: "missing",
      source: "none",
      reviewNote:
        "No matching sample activity found by the second delayed check.",
    },
  ],
};

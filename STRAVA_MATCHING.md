# Strava Matching

AfterRun matching is designed for delayed, consent-based result preparation. The public repository demonstrates the rules with synthetic data and pure TypeScript. It does not connect to real Strava.

Relevant files:

- [`src/lib/stravaMatchingPreview.ts`](src/lib/stravaMatchingPreview.ts)
- [`src/lib/stravaTypes.ts`](src/lib/stravaTypes.ts)
- [`src/data/mockMatching.ts`](src/data/mockMatching.ts)
- [`src/lib/stravaMatchingPreview.test.ts`](src/lib/stravaMatchingPreview.test.ts)
- [`docs/code-samples/`](docs/code-samples/)

## Delayed Checking

AfterRun is not live timing. Timed runners record normally and sync to Strava as usual. AfterRun checks later after an upload deadline, with a second delayed check available to allow for normal sync delays.

This keeps the system calmer than live polling and makes the organiser review workflow explicit.

## Minimum Useful Activity Fields

The matcher works from sanitised activity summaries, not full activity payloads. The public type includes only fields needed to reason about matching:

- activity type and sport type;
- start date;
- distance;
- elapsed time;
- moving time;
- manual-entry flag;
- privacy/visibility fields;
- minimal identifiers where a server-side workflow may need them.

Normal result display should not expose maps, GPS traces, heart rate, cadence, power, calories, full payloads, activity names, raw activity IDs, upload IDs, or token values.

## Automatic Match Criteria

A clean automatic match needs:

- a visible usable activity;
- a run activity type;
- a start time inside the accepted event window;
- a distance inside the event tolerance;
- an elapsed time value;
- exactly one clean plausible candidate.

Elapsed time is the ranking basis. Moving time is not used for ranking.

## Review Cases

The matcher returns review outcomes instead of guessing when something is close or ambiguous:

- manual Strava activity;
- missing or inconsistent activity type;
- start time missing or outside the window;
- distance missing or outside tolerance;
- elapsed time missing;
- significant elapsed/moving-time difference;
- multiple possible clean activities.

These cases are neutral. They do not assume wrongdoing. They tell the organiser that a private review decision is needed.

## Missing And Late Syncs

If no usable activity is available by a delayed check, the result can remain missing. A later check can still catch normal sync delay if the event workflow allows it. Activities that arrive after the final check should not be silently accepted by the automatic flow.

## OAuth And Webhook Samples

The files under [`docs/code-samples/`](docs/code-samples/) are illustrative only. They show server-side control-flow ideas for OAuth callback handling, token separation, scope checking, webhook verification, and deauthorisation handling.

They are intentionally detached from live infrastructure and are not imported by the demo runtime.

## Privacy Minimisation

Matching exists to answer a narrow question: did this consenting timed runner have a plausible event activity that can support a private result?

It is not a public Strava scraper, a general activity analytics system, or a way for organisers to inspect raw athlete activity data.

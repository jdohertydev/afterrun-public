# Privacy Design

AfterRun is designed around a simple privacy principle: only timed runners who explicitly opt in for a specific event should be considered for results.

This public repository contains synthetic data only. It does not include real runner data, live OAuth credentials, live Strava connections, or private operational infrastructure.

## Timed And Untimed Runners

Timing is optional.

Timed runners opt in to results for a specific event. Untimed runners can still take part socially without connecting Strava and are not normally stored as participants or result rows.

This keeps the data model aligned with the product need: AfterRun only needs records for people who ask to be included in delayed private results.

## OAuth Authorisation Vs Event Consent

OAuth authorisation and event-specific consent are separate concepts.

OAuth authorisation allows AfterRun to receive permitted Strava access for a runner. Event-specific consent says that AfterRun may use that access to check for a matching activity for one event result purpose.

A Strava connection alone should not enter a runner into every future event. Each timed event entry needs its own clear opt-in.

## Data Minimisation

AfterRun is designed to use the minimum useful information for delayed result matching:

- event rules such as date, start window, expected distance, tolerance, and check times;
- timed participant and consent state;
- a separated Strava connection record;
- sanitised activity summary fields needed for matching;
- minimal result state.

Normal result display should not include GPS traces, maps, heart rate, cadence, power, calories, full activity payloads, activity names, raw activity IDs, upload IDs, or token values.

## Token Separation

Strava access tokens and refresh tokens are server-side secrets. They belong in separated connection storage and should never appear in browser-facing UI, logs, public demo data, result rows, or documentation examples.

The public SQL example keeps `strava_connections` separate from participants and results to make that boundary visible.

## Private-First Results

AfterRun is review-first. Matched rows can be ranked privately, while needs-review and missing rows stay out of positions until the organiser resolves them.

The public demo result page shows only synthetic private result statuses. It is not a public leaderboard and does not publish live event results.

## Deauthorisation And Deletion

A live implementation should allow runners to revoke Strava access and request deletion of event-specific data. Deauthorisation should clear or invalidate stored token material. Deletion should be handled carefully where event records, participant records, and organiser-private result records intersect.

The public [`/data-deletion`](src/app/data-deletion/page.tsx) page explains those principles without publishing a live support queue.

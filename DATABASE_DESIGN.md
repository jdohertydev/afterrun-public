# Database Design

The public SQL files are architectural portfolio examples. They are not the live migration history for the private implementation.

Relevant files:

- [`supabase/public-schema.sql`](supabase/public-schema.sql)
- [`supabase/public-rls-examples.sql`](supabase/public-rls-examples.sql)
- [`supabase/public-seed.sql`](supabase/public-seed.sql)

## Schema Overview

The curated schema models the smallest useful shape for private, delayed, Strava-assisted results.

`organiser_profiles` records organiser approval state for Auth users. The example keeps approval explicit so event management can be limited to trusted organisers.

`events` stores event rules: organiser ownership, date, location, expected distance, distance tolerance, start window, upload deadline, delayed check times, and private result access.

`participants` stores timed-runner entries only. Consent fields are part of the participant record because timing is optional and event-specific.

`results` stores delayed result status, source, elapsed result time where available, and review notes. It does not store positions.

`strava_connections` stores server-side Strava connection material separately from participants and result display data.

`strava_oauth_states` stores short-lived OAuth state records used to protect the OAuth callback flow.

## Consent And Results

Consent is modelled close to the timed participant because the important question is not simply whether a runner once connected Strava. The important question is whether the runner opted in to this event's timed result workflow.

Results are intentionally stateful. A matched result is rankable, while needs-review and missing states communicate why a runner is not ranked yet. This avoids silently accepting doubtful activity data.

## Calculated Positions

Position is calculated from eligible matched results ordered by elapsed time. It is not stored as a column.

This avoids stale positions when a result changes state, a missing activity later appears, or an organiser resolves a review case.

## RLS Concepts

The public RLS example separates SQL grants from row-level policies. It demonstrates that:

- organisers can read their own approval state;
- approved organisers can own private current or future events;
- browser-facing roles do not get direct token-table access;
- token and OAuth-state tables remain server-side concerns.

The examples are intended to show ownership and privacy boundaries, not to provide a complete live deployment recipe.

## Seed Data

[`supabase/public-seed.sql`](supabase/public-seed.sql) uses synthetic event, participant, and result rows. It intentionally avoids inserting Strava token records or OAuth state rows because those represent secrets or short-lived security state in a live system.

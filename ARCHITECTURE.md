# Architecture

AfterRun is designed as a private-first, delayed-results workflow for informal running events and community time trials. This public repository shows the portfolio-safe version of that architecture with static pages, synthetic data, pure TypeScript matching logic, and curated SQL examples.

## Public Repo Shape

The public app uses the Next.js App Router for the UI:

- [`src/app/page.tsx`](src/app/page.tsx) for the homepage.
- [`src/app/events/demo/page.tsx`](src/app/events/demo/page.tsx) for the demo overview.
- [`src/app/events/demo/join/page.tsx`](src/app/events/demo/join/page.tsx) for the disabled runner opt-in mock.
- [`src/app/events/demo/results/page.tsx`](src/app/events/demo/results/page.tsx) for synthetic private result statuses.
- [`src/app/faq/page.tsx`](src/app/faq/page.tsx), [`src/app/privacy/page.tsx`](src/app/privacy/page.tsx), [`src/app/support/page.tsx`](src/app/support/page.tsx), and [`src/app/data-deletion/page.tsx`](src/app/data-deletion/page.tsx) for public support and privacy framing.

The synthetic demo does not connect to live Supabase, Strava, or any external service.

## Core Flow

```text
Runner
  -> records with own watch or phone
  -> activity syncs to Strava as normal
  -> AfterRun server checks later for opted-in timed runners
  -> matching rules classify the activity
  -> result state is stored or prepared
  -> organiser reviews private results
```

The important architectural choice is delay. AfterRun checks after an upload deadline and can check once more later to allow normal sync delays. It is not live timing and avoids constant polling.

## Matching Boundary

Matching logic is represented as pure TypeScript so it can be tested without live credentials:

- [`src/lib/stravaMatchingPreview.ts`](src/lib/stravaMatchingPreview.ts)
- [`src/lib/stravaTypes.ts`](src/lib/stravaTypes.ts)
- [`src/data/mockMatching.ts`](src/data/mockMatching.ts)

The matcher receives sanitised Strava activity summaries and event rules. It returns explicit outcomes such as would match, would need review, would be missing, or ineligible. Ambiguous cases stay review-first.

## Data Boundary

The private implementation conceptually uses Supabase Auth, PostgreSQL, RLS, and trusted server-side operations. The public repository includes curated examples only:

- [`supabase/public-schema.sql`](supabase/public-schema.sql)
- [`supabase/public-rls-examples.sql`](supabase/public-rls-examples.sql)
- [`supabase/public-seed.sql`](supabase/public-seed.sql)

Browser-facing code should never expose OAuth token material, raw Strava payloads, privileged database access, or organiser-private event data. Trusted server-side operations are responsible for token exchange, scheduled checks, and writes.

## Strava Integration Boundary

Strava OAuth and webhook handling are server-side concerns. The public examples under [`docs/code-samples/`](docs/code-samples/) are illustrative and intentionally detached from live infrastructure:

- [`docs/code-samples/strava-oauth-callback-outline.ts`](docs/code-samples/strava-oauth-callback-outline.ts)
- [`docs/code-samples/strava-webhook-route.ts`](docs/code-samples/strava-webhook-route.ts)

OAuth authorisation is not the same as event consent. A runner may authorise access, but AfterRun should only check activity data for an event where that runner explicitly opted in.

## Result States

AfterRun keeps result state explicit:

- `matched`: accepted and rankable.
- `needs_review`: plausible or close, but requires organiser review.
- `missing`: no usable activity found by the delayed checks.
- `pending`: waiting for the check workflow to complete.
- `removed_from_results`: excluded from rankings.

Positions are calculated from eligible matched results rather than stored as durable data.

## Public And Private Separation

The public repo is a recruiter-facing demonstration. It includes synthetic UI routes, architecture examples, SQL examples, and tests. It excludes private runner data, live infrastructure, private operational scripts, credentials, deployment configuration, and live service connections.

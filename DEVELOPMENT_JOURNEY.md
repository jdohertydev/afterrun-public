# Development Journey

AfterRun was built incrementally around a deliberately narrow product idea: optional delayed results for informal running events, without chip timing, barcode scanning, finish-line hardware, or live timing.

## 1. Product And MVP Definition

The first step was defining what AfterRun should be and, just as importantly, what it should not be. The core product shape became a community time trial flow where some runners opt in to timing and others take part socially.

That early scope control kept the design focused on consent, private results, low organiser admin, and delayed checking.

## 2. Synthetic Demo

The public UI was then shaped around a static synthetic demo: a homepage, sample event overview, timed-runner join mock, private result review mock, FAQ, privacy notes, support boundary, and deletion principles.

This made the product understandable without connecting to private infrastructure or exposing real participant data.

## 3. Database Model

The database model introduced organisers, events, timed participants, consent, results, separated Strava connections, and OAuth state.

The model favours explicit state over hidden assumptions. Needs-review and missing rows are first-class outcomes, while result positions are calculated from accepted matched results rather than stored.

## 4. Mock Matching

Mock matching explored the core rule set before live integration concerns: activity type, start window, distance tolerance, upload timing, and elapsed time.

Synthetic scenarios made it possible to reason about clear matches, missing activities, delayed uploads, and review cases without depending on external services.

## 5. Ranked Result Logic

Ranking logic was separated from matching state. Only accepted matched results receive positions. Needs-review, missing, pending, and removed rows stay out of rankings until the organiser resolves them.

This keeps the result table honest when the system does not have enough confidence to rank a runner automatically.

## 6. OAuth And Privacy Architecture

The Strava-assisted design separated OAuth authorisation from event-specific consent. Token material belongs server-side and away from result display data.

The result UI stays minimal and avoids GPS traces, maps, heart rate, cadence, power, full activity payloads, and detailed athlete analytics.

## 7. Delayed Workflow Validation

Real-world testing informed the delayed workflow: runners record normally, sync later, and organisers review private results after checks complete.

All real participant data, event specifics, operational notes, and private test artefacts remain outside this public repository.

## 8. Organiser And Security Architecture

The organiser architecture introduced approval and ownership concepts so trusted organisers can be separated from general browser access.

The public SQL examples show row-level security ideas for organiser approval, owned private events, and server-only token tables without exposing live configuration.

## 9. Sanitised Public Portfolio Repo

This repository is the recruiter-facing version. It preserves the engineering story, core code examples, public-safe SQL, and synthetic demo while excluding private infrastructure, live credentials, real runner data, private operational scripts, and deployment details.

The result is intentionally modest: a credible technical portfolio slice, not a claim of production readiness.

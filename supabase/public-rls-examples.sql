-- AfterRun public portfolio RLS example.
-- This file demonstrates security concepts for the recruiter-facing repo.
-- It is not a migration for the private AfterRun production project.

-- RLS policies and SQL grants are separate layers:
-- - grants decide whether a role can attempt an operation on a table;
-- - RLS policies decide which rows are visible or writable for that operation.
-- Trusted server-side operations may use privileged database access, but
-- browser-facing roles should stay tightly scoped.

alter table public.organiser_profiles enable row level security;

revoke all
  on table public.organiser_profiles
  from anon, authenticated;

grant select
  on table public.organiser_profiles
  to authenticated;

drop policy if exists organiser_profiles_select_own
  on public.organiser_profiles;

create policy organiser_profiles_select_own
  on public.organiser_profiles
  for select
  to authenticated
  using (auth.uid() = user_id);

-- No INSERT or UPDATE policy is granted to authenticated users here.
-- Organisers can read their own approval state, but they cannot approve
-- themselves through browser access.

alter table public.events enable row level security;

revoke insert, update, delete, truncate, references, trigger
  on table public.events
  from anon, authenticated;

grant select
  on table public.events
  to authenticated;

grant insert
  on table public.events
  to authenticated;

drop policy if exists events_select_current_future_owned_by_approved_organiser
  on public.events;

create policy events_select_current_future_owned_by_approved_organiser
  on public.events
  for select
  to authenticated
  using (
    organiser_user_id = auth.uid()
    and event_date >= current_date
    and exists (
      select 1
      from public.organiser_profiles
      where organiser_profiles.user_id = auth.uid()
        and organiser_profiles.approval_status = 'approved'
    )
  );

drop policy if exists events_insert_private_owned_by_approved_organiser
  on public.events;

create policy events_insert_private_owned_by_approved_organiser
  on public.events
  for insert
  to authenticated
  with check (
    organiser_user_id = auth.uid()
    and event_date >= current_date
    and results_access = 'private'
    and exists (
      select 1
      from public.organiser_profiles
      where organiser_profiles.user_id = auth.uid()
        and organiser_profiles.approval_status = 'approved'
    )
  );

-- The public portfolio demo is static/synthetic and does not depend on these
-- policies at runtime. They are included to show the intended private-event
-- ownership boundary for a Supabase-backed implementation.

alter table public.strava_connections enable row level security;
alter table public.strava_oauth_states enable row level security;

revoke all
  on table public.strava_connections
  from anon, authenticated;

revoke all
  on table public.strava_oauth_states
  from anon, authenticated;

-- No browser-facing SELECT policy is created for OAuth token or OAuth state
-- tables. Token values are server-side secrets, not participant/result display
-- data. Server routes should expose only sanitized matching outcomes.

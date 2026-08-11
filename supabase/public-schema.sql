-- AfterRun public portfolio schema example.
-- This file demonstrates the database shape for the recruiter-facing repo.
-- It is not a migration for the private AfterRun production project.

-- Supabase projects normally provide gen_random_uuid(). Keep this here as an
-- explicit schema dependency for local readers.
create extension if not exists pgcrypto;

create table if not exists public.organiser_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  approval_status text not null default 'pending',
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint organiser_profiles_approval_status_check
    check (approval_status in ('pending', 'approved', 'rejected')),
  constraint organiser_profiles_admin_note_length_check
    check (admin_note is null or char_length(admin_note) <= 500)
);

comment on table public.organiser_profiles is
  'Manual approval records for Supabase Auth organiser accounts. Organisers must be approved before they may manage private events.';

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  organiser_user_id uuid references auth.users(id) on delete set null,
  name text not null,
  event_date date not null,
  location text not null,
  route_description text,
  expected_distance_km numeric(6, 2) not null,
  distance_tolerance_km numeric(5, 2) not null,
  scheduled_start_time time not null,
  start_window_before_minutes integer not null default 15,
  start_window_after_minutes integer not null default 30,
  strava_sync_deadline timestamptz not null,
  first_check_time timestamptz not null,
  second_check_time timestamptz not null,
  results_access text not null default 'private',
  organiser_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint events_expected_distance_positive
    check (expected_distance_km > 0),
  constraint events_distance_tolerance_not_negative
    check (distance_tolerance_km >= 0),
  constraint events_start_window_before_not_negative
    check (start_window_before_minutes >= 0),
  constraint events_start_window_after_not_negative
    check (start_window_after_minutes >= 0),
  constraint events_check_order
    check (
      first_check_time >= strava_sync_deadline
      and second_check_time >= first_check_time
    ),
  constraint events_results_access_private
    check (results_access = 'private')
);

comment on table public.events is
  'Private-first informal running events. Upload deadline, first check, and second check support delayed results rather than live timing.';

create table if not exists public.participants (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  first_name text not null,
  last_name text not null,
  club text,
  result_category text,
  consent_given boolean not null default false,
  consent_given_at timestamptz,
  consent_text_version text,
  strava_connected boolean not null default false,
  strava_connected_at timestamptz,
  status text not null default 'entered',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint participants_status_allowed
    check (status in ('entered', 'removed_from_results')),
  constraint participants_consent_timestamp_consistent
    check (
      (consent_given = false and consent_given_at is null)
      or (consent_given = true and consent_given_at is not null)
    )
);

comment on table public.participants is
  'Timed-runner entries only. Untimed social runners do not need stored attendance records or result rows.';

create index if not exists participants_event_id_idx
  on public.participants(event_id);

create table if not exists public.results (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  participant_id uuid not null references public.participants(id) on delete cascade,
  status text not null default 'pending',
  source text not null default 'none',
  elapsed_time_seconds integer,
  review_reason text,
  organiser_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint results_one_per_participant_per_event
    unique (event_id, participant_id),
  constraint results_elapsed_time_positive
    check (elapsed_time_seconds is null or elapsed_time_seconds > 0),
  constraint results_status_allowed
    check (
      status in (
        'pending',
        'matched',
        'needs_review',
        'missing',
        'removed_from_results'
      )
    ),
  constraint results_source_allowed
    check (source in ('none', 'strava', 'manual')),
  constraint results_matched_requires_time
    check (status <> 'matched' or elapsed_time_seconds is not null)
);

comment on table public.results is
  'Minimal delayed-result state. Result position is calculated from eligible matched results and is not stored.';

create index if not exists results_event_id_idx
  on public.results(event_id);

create index if not exists results_participant_id_idx
  on public.results(participant_id);

create table if not exists public.strava_connections (
  id uuid primary key default gen_random_uuid(),
  participant_id uuid not null references public.participants(id) on delete cascade,
  strava_athlete_id bigint not null,
  access_token text,
  refresh_token text,
  expires_at timestamptz not null,
  scope text,
  connected_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  disconnected_at timestamptz,
  deauthorized_at timestamptz,
  constraint strava_connections_active_tokens_required
    check (
      disconnected_at is not null
      or deauthorized_at is not null
      or (access_token is not null and refresh_token is not null)
    )
);

comment on table public.strava_connections is
  'Server-side OAuth connection data, separated from participant and result display records. Token values are secrets and must never be exposed in public UI.';

comment on column public.strava_connections.access_token is
  'Sensitive short-lived token. Store server-side only.';

comment on column public.strava_connections.refresh_token is
  'Sensitive refresh token. Store server-side only.';

create unique index if not exists strava_connections_one_active_per_participant_idx
  on public.strava_connections(participant_id)
  where disconnected_at is null
    and deauthorized_at is null;

create table if not exists public.strava_oauth_states (
  id uuid primary key default gen_random_uuid(),
  state text not null unique,
  participant_id uuid not null references public.participants(id) on delete cascade,
  event_id uuid not null references public.events(id) on delete cascade,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now(),
  constraint strava_oauth_states_expires_after_created
    check (expires_at > created_at),
  constraint strava_oauth_states_state_min_length
    check (char_length(state) >= 20)
);

comment on table public.strava_oauth_states is
  'Short-lived cryptographically random OAuth state records. They are consumed during callback handling before any token exchange.';

create index if not exists strava_oauth_states_state_idx
  on public.strava_oauth_states(state);

-- Deliberate non-goals:
-- - no Strava activity payload table;
-- - no maps, GPS traces, heart rate, cadence, power, streams, or calories;
-- - no public result-position column;
-- - no stored records for untimed social runners.

-- AfterRun public portfolio seed example.
-- This file demonstrates synthetic data for the recruiter-facing repo.
-- It is not a migration or seed file for the private AfterRun production project.

-- organiser_user_id is intentionally null here. In a real Supabase project it
-- would reference auth.users(id), and this public example does not fabricate
-- an Auth user row.

insert into public.events (
  id,
  organiser_user_id,
  name,
  event_date,
  location,
  route_description,
  expected_distance_km,
  distance_tolerance_km,
  scheduled_start_time,
  start_window_before_minutes,
  start_window_after_minutes,
  strava_sync_deadline,
  first_check_time,
  second_check_time,
  results_access,
  organiser_notes
)
values (
  '00000000-0000-4000-8000-000000000101',
  null,
  'Synthetic Riverside 5K',
  '2026-05-30',
  'Riverside Park',
  'Two simple laps of a public park path for a fictional community run.',
  5.00,
  0.15,
  '09:00',
  15,
  30,
  '2026-05-30 11:00:00+00',
  '2026-05-30 11:00:00+00',
  '2026-05-30 12:00:00+00',
  'private',
  'Synthetic portfolio event showing delayed private results.'
)
on conflict (id) do nothing;

insert into public.participants (
  id,
  event_id,
  first_name,
  last_name,
  club,
  result_category,
  consent_given,
  consent_given_at,
  consent_text_version,
  strava_connected,
  strava_connected_at,
  status
)
values
  (
    '00000000-0000-4000-8000-000000000201',
    '00000000-0000-4000-8000-000000000101',
    'Riley',
    'Demo',
    'Harbour Runners',
    'open',
    true,
    '2026-05-30 08:15:00+00',
    'public-demo-consent-v1',
    true,
    '2026-05-30 08:16:00+00',
    'entered'
  ),
  (
    '00000000-0000-4000-8000-000000000202',
    '00000000-0000-4000-8000-000000000101',
    'Mina',
    'Sample',
    null,
    'open',
    true,
    '2026-05-30 08:20:00+00',
    'public-demo-consent-v1',
    true,
    '2026-05-30 08:21:00+00',
    'entered'
  ),
  (
    '00000000-0000-4000-8000-000000000203',
    '00000000-0000-4000-8000-000000000101',
    'Kai',
    'Fiction',
    'City Striders',
    'open',
    true,
    '2026-05-30 08:25:00+00',
    'public-demo-consent-v1',
    true,
    '2026-05-30 08:26:00+00',
    'entered'
  )
on conflict (id) do nothing;

insert into public.results (
  id,
  event_id,
  participant_id,
  status,
  source,
  elapsed_time_seconds,
  review_reason,
  organiser_note
)
values
  (
    '00000000-0000-4000-8000-000000000301',
    '00000000-0000-4000-8000-000000000101',
    '00000000-0000-4000-8000-000000000201',
    'matched',
    'strava',
    1482,
    null,
    'Rankable because the synthetic activity matched the event window and distance tolerance.'
  ),
  (
    '00000000-0000-4000-8000-000000000302',
    '00000000-0000-4000-8000-000000000101',
    '00000000-0000-4000-8000-000000000202',
    'needs_review',
    'strava',
    1505,
    'Distance outside expected range',
    'Not rankable until the organiser reviews the synthetic activity.'
  ),
  (
    '00000000-0000-4000-8000-000000000303',
    '00000000-0000-4000-8000-000000000101',
    '00000000-0000-4000-8000-000000000203',
    'missing',
    'none',
    null,
    'No usable activity found',
    'Not rankable because no matching synthetic activity was available by the delayed checks.'
  )
on conflict (id) do nothing;

-- Positions are deliberately absent from seed data. A result view should sort
-- matched rows by elapsed_time_seconds and calculate display positions at read
-- time. Needs-review and missing rows remain private and unranked.

-- This seed intentionally does not insert strava_connections or OAuth state
-- rows. Those tables contain secrets or short-lived state in a real system.

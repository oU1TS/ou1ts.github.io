-- ========================================================
-- oU1TS Centralized Database: Child Projects Telemetry Architecture
-- ========================================================
-- Central Supabase DB Architecture:
-- The database is shared across the root landing page ('root' = ou1ts.github.io)
-- and all child projects ('portal' = ou1ts.github.io/portal, 'events' = ou1ts.github.io/events, etc.).
--
-- Each user profile in public.profiles contains a "project_tags" array (e.g. ARRAY['root', 'portal', 'events']).
-- The Initiatives Dashboard dynamically renders cards ONLY for initiatives whose project tag
-- is present in the active user's project_tags column.
--
-- Live Child Project Tables:
-- [portal] (Projects Hub):
--   1. public.portal_resources: Curated educational & community resources
--   2. public.stars: User favorites and bookmark engagements
-- [events] (Event Raids):
--   1. public.event_submissions: Event proposals and community updates (pending/approved/rejected)
--   2. public.event_roles: Project-level roles (admin, mod, user)
-- [shared]:
--   1. public.profiles: User registrations with project_tags array
-- ========================================================

-- 1. Ensure RLS on Portal Resources allows public counting
ALTER TABLE IF EXISTS public.portal_resources ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access for portal_resources" ON public.portal_resources;
CREATE POLICY "Public read access for portal_resources" ON public.portal_resources
  FOR SELECT USING (true);

-- 2. Ensure RLS on Stars allows public counting
ALTER TABLE IF EXISTS public.stars ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access for stars" ON public.stars;
CREATE POLICY "Public read access for stars" ON public.stars
  FOR SELECT USING (true);

-- 3. Ensure RLS on Event Submissions allows public counting / telemetry
ALTER TABLE IF EXISTS public.event_submissions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access for event_submissions telemetry" ON public.event_submissions;
CREATE POLICY "Public read access for event_submissions telemetry" ON public.event_submissions
  FOR SELECT USING (true);

-- 4. Ensure RLS on Event Roles allows public counting / staff telemetry
ALTER TABLE IF EXISTS public.event_roles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access for event_roles telemetry" ON public.event_roles;
CREATE POLICY "Public read access for event_roles telemetry" ON public.event_roles
  FOR SELECT USING (true);

-- 5. Live Telemetry View for Projects Hub ('portal')
CREATE OR REPLACE VIEW public.portal_telemetry_view AS
SELECT
  'Projects Hub' AS project_name,
  'portal' AS project_tag,
  'Ecosystem Core' AS category,
  'Operational' AS status,
  'online' AS status_type,
  99.9 AS health_score,
  'Central gateway & resource directory. Connected to live Supabase portal database.' AS summary,
  (SELECT COUNT(*) FROM public.portal_resources WHERE status = 'approved') AS live_resources_count,
  (SELECT COUNT(*) FROM public.stars) AS total_stars_count,
  (SELECT COUNT(*) FROM public.profiles WHERE 'portal' = ANY(project_tags)) AS active_members_count;

GRANT SELECT ON public.portal_telemetry_view TO anon, authenticated;

-- 6. Live Telemetry View for Event Raids ('events')
CREATE OR REPLACE VIEW public.events_telemetry_view AS
SELECT
  'Event Raids' AS project_name,
  'events' AS project_tag,
  'Campus Events' AS category,
  'Operational' AS status,
  'online' AS status_type,
  99.4 AS health_score,
  'Campus tech raids, hackathons, and event proposals. Connected to live Supabase event database.' AS summary,
  (SELECT COUNT(*) FROM public.event_submissions) AS total_submissions_count,
  (SELECT COUNT(*) FROM public.event_roles) AS total_staff_count,
  (SELECT COUNT(*) FROM public.profiles WHERE 'events' = ANY(project_tags)) AS active_members_count;

GRANT SELECT ON public.events_telemetry_view TO anon, authenticated;

-- V1 launch: public events with external RSVP links, admin image uploads, and
-- applications that only arrive through the server route (spam-checked).
-- Run once in the Supabase SQL Editor. Safe to re-run.

-- Events --------------------------------------------------------------------

-- External RSVP link (Partiful, etc.). Shown as the event's RSVP button.
ALTER TABLE events ADD COLUMN IF NOT EXISTS rsvp_url TEXT;

-- The V1 admin form doesn't ask for a category or creator.
ALTER TABLE events ALTER COLUMN category SET DEFAULT 'other';
ALTER TABLE events ALTER COLUMN created_by DROP NOT NULL;

-- "Admins can manage events" was FOR ALL with only USING; add WITH CHECK so
-- inserts are explicitly admin-only too.
DROP POLICY IF EXISTS "Admins can manage events" ON events;
CREATE POLICY "Admins can manage events"
  ON events FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Event images --------------------------------------------------------------

INSERT INTO storage.buckets (id, name, public)
VALUES ('event-images', 'event-images', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Admins can upload event images" ON storage.objects;
CREATE POLICY "Admins can upload event images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'event-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can update event images" ON storage.objects;
CREATE POLICY "Admins can update event images"
  ON storage.objects FOR UPDATE
  USING (bucket_id = 'event-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can delete event images" ON storage.objects;
CREATE POLICY "Admins can delete event images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'event-images' AND public.is_admin());

-- Applications --------------------------------------------------------------

-- Applications are now inserted only by /api/applications (service role),
-- which validates input and filters spam. Close the direct public insert so
-- bots can't bypass it with the public anon key.
DROP POLICY IF EXISTS "Anyone can create applications" ON applications;

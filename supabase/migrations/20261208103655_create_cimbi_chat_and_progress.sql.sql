/*
# Cimbi chat, education progress and widget position

1. New Tables
- `cimbi_chat_messages`: the private chat between a family member and the Cimbi assistant.
  - `id` (uuid, primary key)
  - `member_id` (text, must be one of the seven family member keys)
  - `role` (text: 'user' or 'assistant')
  - `body` (text, message text, up to 4000 characters)
  - `created_at` (timestamp)
- `cimbi_education_progress`: which education module a member completed.
  - `member_id` (text, one of the family member keys)
  - `lesson_id` (text, education lesson identifier)
  - `completed_at` (timestamp)
- `cimbi_widget_position`: the saved floating button position per member.
  - `member_id` (text, primary key, one row per member)
  - `x` (integer, pixels from the left edge)
  - `y` (integer, pixels from the top edge)

2. Security
- Row level security is enabled on all three tables.
- The app has no account sign-in (family password only), so all tables grant access to `anon` and `authenticated`.
- Chat messages: read and insert only, no edit or delete.
- Education progress: full CRUD so a lesson can be marked done and unmarked.
- Widget position: read, insert and update per member.
- `member_id` is restricted to the known family member keys by check constraints.

3. Realtime
- `cimbi_chat_messages` is added to the realtime publication so Cimbi answers appear live on all family devices.

4. Notes
- Statements are idempotent: tables, policies and publication membership are only created when missing.
*/

CREATE TABLE IF NOT EXISTS cimbi_chat_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id text NOT NULL CHECK (member_id IN ('greti', 'szabina', 'pisti', 'david', 'zoli', 'gyongyi', 'kitti')),
  role text NOT NULL CHECK (role IN ('user', 'assistant')),
  body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 4000),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS cimbi_chat_messages_member_idx ON cimbi_chat_messages (member_id, created_at);

ALTER TABLE cimbi_chat_messages ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON cimbi_chat_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_cimbi_chat" ON cimbi_chat_messages;
CREATE POLICY "anon_select_cimbi_chat" ON cimbi_chat_messages FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_cimbi_chat" ON cimbi_chat_messages;
CREATE POLICY "anon_insert_cimbi_chat" ON cimbi_chat_messages FOR INSERT
  TO anon, authenticated WITH CHECK (true);

CREATE TABLE IF NOT EXISTS cimbi_education_progress (
  member_id text NOT NULL CHECK (member_id IN ('greti', 'szabina', 'pisti', 'david', 'zoli', 'gyongyi', 'kitti')),
  lesson_id text NOT NULL,
  completed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (member_id, lesson_id)
);

ALTER TABLE cimbi_education_progress ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON cimbi_education_progress TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_cimbi_progress" ON cimbi_education_progress;
CREATE POLICY "anon_select_cimbi_progress" ON cimbi_education_progress FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_cimbi_progress" ON cimbi_education_progress;
CREATE POLICY "anon_insert_cimbi_progress" ON cimbi_education_progress FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_cimbi_progress" ON cimbi_education_progress;
CREATE POLICY "anon_update_cimbi_progress" ON cimbi_education_progress FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_cimbi_progress" ON cimbi_education_progress;
CREATE POLICY "anon_delete_cimbi_progress" ON cimbi_education_progress FOR DELETE
  TO anon, authenticated USING (true);

CREATE TABLE IF NOT EXISTS cimbi_widget_position (
  member_id text PRIMARY KEY CHECK (member_id IN ('greti', 'szabina', 'pisti', 'david', 'zoli', 'gyongyi', 'kitti')),
  x integer NOT NULL,
  y integer NOT NULL
);

ALTER TABLE cimbi_widget_position ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE ON cimbi_widget_position TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_cimbi_position" ON cimbi_widget_position;
CREATE POLICY "anon_select_cimbi_position" ON cimbi_widget_position FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_cimbi_position" ON cimbi_widget_position;
CREATE POLICY "anon_insert_cimbi_position" ON cimbi_widget_position FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_cimbi_position" ON cimbi_widget_position;
CREATE POLICY "anon_update_cimbi_position" ON cimbi_widget_position FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'cimbi_chat_messages'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE cimbi_chat_messages;
  END IF;
END $$;

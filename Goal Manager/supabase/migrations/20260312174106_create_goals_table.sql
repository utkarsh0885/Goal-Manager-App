/*
  # Create goals table

  1. New Tables
    - `goals`
      - `id` (uuid, primary key) - Unique identifier for each goal
      - `title` (text, required) - The goal title
      - `description` (text) - Detailed description of the goal
      - `status` (text, default 'pending') - Status of the goal (pending/completed)
      - `created_at` (timestamptz) - Timestamp when the goal was created

  2. Security
    - Enable RLS on `goals` table
    - Add policy for public users to read all goals
    - Add policy for public users to create new goals
    - Add policy for public users to update goals
    - Add policy for public users to delete goals

  Note: This is a simple app without authentication, so policies allow public access.
*/

CREATE TABLE IF NOT EXISTS goals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'completed')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE goals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view goals"
  ON goals FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create goals"
  ON goals FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update goals"
  ON goals FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete goals"
  ON goals FOR DELETE
  USING (true);
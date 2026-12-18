/*
# Create quote_requests table for roofing website lead capture

1. New Tables
- `quote_requests`
  - `id` (uuid, primary key, auto-generated)
  - `full_name` (text, not null) - homeowner's name from the estimate form
  - `phone` (text, not null) - callback phone number
  - `street_address` (text, not null) - property address for the inspection
  - `service_needed` (text, not null) - one of: Full Roof Replacement, Storm/Hail Damage Repair, Roof Leak Repair, Gutters & Siding
  - `created_at` (timestamptz, defaults to now)

2. Security
- Enable RLS on `quote_requests`.
- This is a public, no-sign-in marketing site: visitors submit leads anonymously.
- Grant INSERT to anon + authenticated so the public form can save submissions.
- Grant SELECT only to service_role (company staff tooling) — the public cannot read the leads table.
- Allow INSERT only (no UPDATE/SELECT for anon) because a lead form should be write-only for visitors.
*/

CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  phone text NOT NULL,
  street_address text NOT NULL,
  service_needed text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON quote_requests TO anon, authenticated;
GRANT SELECT ON quote_requests TO service_role;

DROP POLICY IF EXISTS "Public can submit quote requests" ON quote_requests;
CREATE POLICY "Public can submit quote requests"
ON quote_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

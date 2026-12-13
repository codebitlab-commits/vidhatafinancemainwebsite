/*
# Create loan_enquiries table (single-tenant, no auth)

1. New Tables
- `loan_enquiries`: stores enquiries submitted through the website contact form.
  - `id` (uuid, primary key)
  - `full_name` (text, not null) — enquirer's full name
  - `mobile` (text, not null) — contact mobile number
  - `email` (text, not null) — contact email address
  - `city` (text, not null) — enquirer's city
  - `loan_category` (text, not null) — loan product of interest
  - `loan_amount` (text, nullable) — required loan amount as entered
  - `message` (text, nullable) — additional details
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `loan_enquiries`.
- No public read access: only INSERT is allowed for anon/authenticated website
  visitors; enquiries can only be read through the service role (company access).
3. Grants
- INSERT grant to anon and authenticated for the enquiry form.
- Full privileges for service_role so the company can retrieve enquiries.
*/

CREATE TABLE IF NOT EXISTS loan_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  mobile text NOT NULL,
  email text NOT NULL,
  city text NOT NULL,
  loan_category text NOT NULL,
  loan_amount text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE loan_enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON loan_enquiries TO anon, authenticated;
GRANT ALL ON loan_enquiries TO service_role;

DROP POLICY IF EXISTS "Anyone can submit an enquiry" ON loan_enquiries;
CREATE POLICY "Anyone can submit an enquiry"
ON loan_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);

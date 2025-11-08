/*
  # Blood Donation Management System Database Schema

  1. New Tables
    - `donors`
      - `id` (uuid, primary key)
      - `name` (text, not null)
      - `age` (integer, not null, check constraint 18-65)
      - `contact` (text, not null)
      - `location` (text, not null)
      - `blood_group` (text, not null, check constraint for valid blood groups)
      - `created_at` (timestamp with timezone, default now)
    
    - `blood_requests`
      - `id` (uuid, primary key)
      - `name` (text, not null)
      - `contact` (text, not null)
      - `location` (text, not null)
      - `blood_group` (text, not null, check constraint for valid blood groups)
      - `urgency` (text, not null, check constraint for valid urgency levels)
      - `created_at` (timestamp with timezone, default now)

  2. Security
    - Enable RLS on both tables
    - Add policies for public read access (donors can be viewed by requesters)
    - Add policies for public insert access (anyone can register as donor or submit request)
    - Add policies for authenticated admin access for management operations

  3. Indexes
    - Add indexes on blood_group for fast matching
    - Add indexes on created_at for sorting
*/

-- Create donors table
CREATE TABLE IF NOT EXISTS donors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  age integer NOT NULL,
  contact text NOT NULL,
  location text NOT NULL,
  blood_group text NOT NULL,
  created_at timestamptz DEFAULT now(),
  
  -- Constraints
  CONSTRAINT valid_age CHECK (age >= 18 AND age <= 65),
  CONSTRAINT valid_blood_group CHECK (blood_group IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'))
);

-- Create blood_requests table
CREATE TABLE IF NOT EXISTS blood_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  contact text NOT NULL,
  location text NOT NULL,
  blood_group text NOT NULL,
  urgency text NOT NULL DEFAULT 'normal',
  created_at timestamptz DEFAULT now(),
  
  -- Constraints
  CONSTRAINT valid_blood_group CHECK (blood_group IN ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-')),
  CONSTRAINT valid_urgency CHECK (urgency IN ('urgent', 'within-24hrs', 'normal'))
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_donors_blood_group ON donors(blood_group);
CREATE INDEX IF NOT EXISTS idx_donors_created_at ON donors(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_requests_blood_group ON blood_requests(blood_group);
CREATE INDEX IF NOT EXISTS idx_requests_created_at ON blood_requests(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_requests_urgency ON blood_requests(urgency);

-- Enable Row Level Security
ALTER TABLE donors ENABLE ROW LEVEL SECURITY;
ALTER TABLE blood_requests ENABLE ROW LEVEL SECURITY;

-- Policies for donors table
-- Allow public read access (so requesters can see available donors)
CREATE POLICY "Anyone can view donors"
  ON donors
  FOR SELECT
  TO public
  USING (true);

-- Allow public insert (anyone can register as donor)
CREATE POLICY "Anyone can register as donor"
  ON donors
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Allow authenticated users (admins) to delete donors
CREATE POLICY "Authenticated users can delete donors"
  ON donors
  FOR DELETE
  TO authenticated
  USING (true);

-- Policies for blood_requests table
-- Allow public read access (so admins and donors can see requests)
CREATE POLICY "Anyone can view blood requests"
  ON blood_requests
  FOR SELECT
  TO public
  USING (true);

-- Allow public insert (anyone can submit blood request)
CREATE POLICY "Anyone can submit blood request"
  ON blood_requests
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Allow authenticated users (admins) to delete requests
CREATE POLICY "Authenticated users can delete blood requests"
  ON blood_requests
  FOR DELETE
  TO authenticated
  USING (true);
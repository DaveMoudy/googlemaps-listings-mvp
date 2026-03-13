-- ============================================
-- Listings Map — Supabase Schema
-- ============================================
-- Run this in your Supabase SQL Editor to set up the database.

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Listings table
CREATE TABLE IF NOT EXISTS listings (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  metro_distance_km DOUBLE PRECISION,
  nearest_metro_station TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster status filtering (admin panel, public map)
CREATE INDEX IF NOT EXISTS idx_listings_status ON listings (status);

-- Index for geo queries (potential future use)
CREATE INDEX IF NOT EXISTS idx_listings_coords ON listings (latitude, longitude);

-- Row Level Security
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

-- Public can read approved listings
CREATE POLICY "Public can read approved listings"
  ON listings
  FOR SELECT
  USING (status = 'approved');

-- Authenticated users can read all listings (for admin panel)
CREATE POLICY "Authenticated users can read all listings"
  ON listings
  FOR SELECT
  TO authenticated
  USING (true);

-- Service role can insert (API routes use service role key)
CREATE POLICY "Service role can insert"
  ON listings
  FOR INSERT
  TO service_role
  WITH CHECK (true);

-- Service role can update (admin status changes)
CREATE POLICY "Service role can update"
  ON listings
  FOR UPDATE
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Service role can delete
CREATE POLICY "Service role can delete"
  ON listings
  FOR DELETE
  TO service_role
  USING (true);

-- ============================================
-- Create an admin user
-- ============================================
-- After running this schema, create an admin user in
-- Supabase Dashboard > Authentication > Users > Add User
-- Use email/password that you'll use to log in to /admin

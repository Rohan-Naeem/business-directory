-- 003_claims.sql — Listing claim requests (Day 10, 25 Nov 2026)
-- Run this in the Supabase SQL editor (Dashboard > SQL Editor > New query),
-- then verify with: select * from public.claims limit 1;
-- Until this runs, the app keeps working: claims are stored in memory and
-- shown in /admin, and the Supabase insert is best-effort (see
-- DirectoryRepository.submitClaim). Approving a claim sets the business's
-- is_verified to true, which is what makes the Verified badge render.
-- The boss must run this migration in Supabase — it cannot be run from here.

-- 1. Claim requests table.
CREATE TABLE IF NOT EXISTS public.claims (
  id TEXT PRIMARY KEY,
  business_id TEXT NOT NULL,
  business_name TEXT NOT NULL,
  claimant_name TEXT NOT NULL,
  claimant_email TEXT NOT NULL,
  claimant_phone TEXT,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  reviewed_at TIMESTAMPTZ,
  reviewed_by TEXT
);

-- 2. Row Level Security (same pattern as the other public tables:
-- the service-role key bypasses RLS for admin writes; public reads are
-- not exposed — claims are only read through the admin dashboard).
ALTER TABLE public.claims ENABLE ROW LEVEL SECURITY;

-- 3. Indexes for the admin queue.
CREATE INDEX IF NOT EXISTS idx_claims_business_id ON public.claims (business_id);
CREATE INDEX IF NOT EXISTS idx_claims_status ON public.claims (status);
CREATE INDEX IF NOT EXISTS idx_claims_created_at ON public.claims (created_at DESC);

-- 4. is_verified already exists on public.businesses (migration 001,
-- column is_verified BOOLEAN NOT NULL DEFAULT false). No change needed:
-- approving a claim updates it to true.

-- ============================================================
-- REDAN CEO Retreat 2026 — Supabase Database Schema
-- ============================================================
-- Run this entire file once in:
-- Supabase Dashboard → SQL Editor → New query → paste → Run
-- ============================================================


-- ── REGISTRATIONS TABLE ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS registrations (
  id                BIGSERIAL PRIMARY KEY,
  registration_id   TEXT        NOT NULL UNIQUE,
  participant_name  TEXT        NOT NULL,
  position          TEXT        NOT NULL,
  company_name      TEXT        NOT NULL,
  company_address   TEXT        NOT NULL,
  telephone         TEXT        NOT NULL,
  email             TEXT        NOT NULL,
  referral_source   TEXT        NOT NULL,
  comments          TEXT        DEFAULT '',
  registration_fee  INTEGER     NOT NULL DEFAULT 1500,
  payment_status    TEXT        NOT NULL DEFAULT 'pending'
                    CHECK (payment_status IN ('pending', 'paid', 'cancelled')),
  payment_ref       TEXT        DEFAULT '',
  notes             TEXT        DEFAULT '',
  submitted_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── INDEXES ──────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_registrations_reg_id
  ON registrations (registration_id);

CREATE INDEX IF NOT EXISTS idx_registrations_email
  ON registrations (email);

CREATE INDEX IF NOT EXISTS idx_registrations_status
  ON registrations (payment_status);

CREATE INDEX IF NOT EXISTS idx_registrations_submitted
  ON registrations (submitted_at DESC);

-- ── AUTO-UPDATE updated_at ───────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_updated_at ON registrations;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON registrations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();


-- ── ROW LEVEL SECURITY (RLS) ─────────────────────────────────
-- Enable RLS so the anon key can only INSERT, never SELECT/UPDATE/DELETE.
-- This means the public website can submit registrations but cannot
-- read or modify existing ones. Only your service_role key (never
-- exposed in the HTML) can read all rows — used by the Edge Function.

ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

-- Allow anyone (anon key) to insert new registrations
CREATE POLICY "Anyone can register"
  ON registrations
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow the service role (Edge Functions, admin) to do everything
CREATE POLICY "Service role has full access"
  ON registrations
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ── ADMIN VIEW (convenience) ─────────────────────────────────
-- Useful query to paste into the SQL editor to see all registrations:
--
-- SELECT
--   registration_id,
--   submitted_at AT TIME ZONE 'Africa/Lagos' AS submitted_lagos,
--   participant_name,
--   position,
--   company_name,
--   email,
--   telephone,
--   registration_fee,
--   payment_status,
--   payment_ref
-- FROM registrations
-- ORDER BY submitted_at DESC;


-- ── PAID SUMMARY VIEW ────────────────────────────────────────
CREATE OR REPLACE VIEW paid_registrations AS
  SELECT
    registration_id,
    participant_name,
    position,
    company_name,
    email,
    telephone,
    registration_fee,
    payment_ref,
    submitted_at
  FROM registrations
  WHERE payment_status = 'paid'
  ORDER BY submitted_at;

-- ── STATS VIEW ───────────────────────────────────────────────
CREATE OR REPLACE VIEW registration_stats AS
  SELECT
    COUNT(*)                                          AS total_registrations,
    COUNT(*) FILTER (WHERE payment_status = 'paid')   AS paid,
    COUNT(*) FILTER (WHERE payment_status = 'pending') AS pending,
    COUNT(*) FILTER (WHERE payment_status = 'cancelled') AS cancelled,
    SUM(registration_fee) FILTER (WHERE payment_status = 'paid') AS total_revenue_usd,
    MIN(submitted_at)                                 AS first_registration,
    MAX(submitted_at)                                 AS last_registration
  FROM registrations;

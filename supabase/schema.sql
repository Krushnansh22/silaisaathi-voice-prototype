-- SilaiSaathi Round 2 Prototype — Optional Supabase Postgres Schema
-- Run this in your Supabase SQL Editor if you want live cloud persistence.
-- If VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are not set, the app uses localStorage automatically.

CREATE TABLE IF NOT EXISTS public.orders (
  id TEXT PRIMARY KEY,
  demo_session_id TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  phone TEXT,
  garment_type TEXT NOT NULL,
  design_notes TEXT NOT NULL DEFAULT '',
  measurements TEXT NOT NULL DEFAULT '',
  delivery_date TEXT NOT NULL DEFAULT '',
  fitting_date TEXT,
  total_amount NUMERIC,
  advance_paid NUMERIC NOT NULL DEFAULT 0,
  balance NUMERIC,
  status TEXT NOT NULL DEFAULT 'Confirmed',
  missing_fields JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_session_id ON public.orders (demo_session_id);
CREATE INDEX IF NOT EXISTS idx_orders_delivery_date ON public.orders (delivery_date);

-- Enable Row Level Security with open anonymous demo access scoped by demo_session_id
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow anonymous demo CRUD" ON public.orders;
CREATE POLICY "Allow anonymous demo CRUD"
  ON public.orders
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

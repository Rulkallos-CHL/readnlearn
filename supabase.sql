-- File: supabase.sql
-- Run this in your Supabase SQL editor to create the users table.

CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS) for privacy, but for simplicity, we'll use anon key with select/insert policies.
-- In Supabase dashboard, add policies:
-- For select: authenticated or anon can select all (but in practice, limit in JS).
-- For insert: anon can insert.
-- Note: For production, tighten policies and use proper auth.
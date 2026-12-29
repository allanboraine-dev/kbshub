-- ============================================================
-- KBS Connect Hub — Supabase PostgreSQL Schema
-- Kimberley Business Spotlight (KBS) & Business Spotlight Media (BSM)
-- Engineered by Boraine Tech (Pty) Ltd
-- ============================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- 1. Businesses Directory Table
-- ------------------------------------------------------------
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  owner_name text not null,
  category text not null check (
    category in (
      'Health & Medical',
      'Trades & Construction',
      'Tech & Media',
      'Hospitality & Food',
      'Motor & Transport',
      'Professional Services',
      'Retail & Lifestyle'
    )
  ),
  suburb text not null check (
    suburb in (
      'Herlear',
      'Monument Heights',
      'Hadison Park',
      'Beaconsfield',
      'CBD',
      'Royldene',
      'New Park'
    )
  ),
  whatsapp text not null,
  phone text not null,
  tagline text not null,
  description text not null,
  services text[] not null default '{}',
  hours text not null default 'Mon-Fri 08:00-17:00',
  address text not null default '',
  website text,
  accent_color text not null default '#1D4ED8',
  logo_url text,
  banner_url text,
  status text not null default 'pending' check (status in ('approved', 'pending', 'rejected')),
  is_featured boolean not null default false,
  featured_requested boolean not null default false,
  featured_until date,
  whatsapp_clicks integer not null default 0,
  partner_badge text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_businesses_status on public.businesses (status);
create index if not exists idx_businesses_category on public.businesses (category);
create index if not exists idx_businesses_suburb on public.businesses (suburb);
create index if not exists idx_businesses_featured on public.businesses (is_featured desc, created_at desc);

-- ------------------------------------------------------------
-- 2. Structured Referral & Collaboration Board
-- ------------------------------------------------------------
create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('Looking For', 'Offering', 'Collaboration')),
  business_name text not null,
  title text not null,
  category text not null,
  description text not null,
  whatsapp text not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);

create index if not exists idx_opportunities_type on public.opportunities (type);
create index if not exists idx_opportunities_expires on public.opportunities (expires_at desc);

-- ------------------------------------------------------------
-- 3. BSM Category Sponsor Slots
-- ------------------------------------------------------------
create table if not exists public.sponsors (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  sponsor_name text not null,
  label text not null,
  cta_text text not null default 'Learn More',
  cta_url text not null,
  accent_color text not null default '#1D4ED8',
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_sponsors_active on public.sponsors (is_active, category);

-- ------------------------------------------------------------
-- 4. Atomic WhatsApp Click Counter RPC
-- ------------------------------------------------------------
create or replace function public.increment_whatsapp_clicks(business_id uuid)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.businesses
  set whatsapp_clicks = whatsapp_clicks + 1,
      updated_at = now()
  where id = business_id
    and status = 'approved';
$$;

revoke all on function public.increment_whatsapp_clicks(uuid) from public;
grant execute on function public.increment_whatsapp_clicks(uuid) to anon, authenticated;

-- ------------------------------------------------------------
-- 5. Row Level Security (RLS) Policies & Data API Grants
-- ------------------------------------------------------------
alter table public.businesses enable row level security;
alter table public.opportunities enable row level security;
alter table public.sponsors enable row level security;

grant usage on schema public to anon, authenticated;
grant select, insert on public.businesses to anon;
grant select, insert, update, delete on public.businesses to authenticated;
grant select, insert on public.opportunities to anon;
grant select, insert, update, delete on public.opportunities to authenticated;
grant select on public.sponsors to anon;
grant select, insert, update, delete on public.sponsors to authenticated;

-- Public read access to approved businesses
drop policy if exists "Public can read approved businesses" on public.businesses;
create policy "Public can read approved businesses"
  on public.businesses for select
  to anon, authenticated
  using (status = 'approved');

-- Authenticated admins can read/manage all businesses
drop policy if exists "Admins can manage all businesses" on public.businesses;
create policy "Admins can manage all businesses"
  on public.businesses for all
  to authenticated
  using (true)
  with check (true);

-- Public self-service business submissions (always enters as pending)
drop policy if exists "Public can submit pending business" on public.businesses;
create policy "Public can submit pending business"
  on public.businesses for insert
  to anon, authenticated
  with check (status = 'pending' and is_featured = false);

-- Public can read active opportunities
drop policy if exists "Public can read active opportunities" on public.opportunities;
create policy "Public can read active opportunities"
  on public.opportunities for select
  to anon, authenticated
  using (expires_at > now());

-- Public can post opportunities (swap to authenticated-only if desired in production)
drop policy if exists "Public can post opportunities" on public.opportunities;
create policy "Public can post opportunities"
  on public.opportunities for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admins can manage opportunities" on public.opportunities;
create policy "Admins can manage opportunities"
  on public.opportunities for all
  to authenticated
  using (true)
  with check (true);

-- Public can read active sponsors
drop policy if exists "Public can read active sponsors" on public.sponsors;
create policy "Public can read active sponsors"
  on public.sponsors for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Admins can manage sponsors" on public.sponsors;
create policy "Admins can manage sponsors"
  on public.sponsors for all
  to authenticated
  using (true)
  with check (true);

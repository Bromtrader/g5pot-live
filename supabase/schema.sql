-- G5POT LIVE — Supabase schema. Run in SQL editor. RLS on every table.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'fan' check (role in ('fan', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.episodes (
  id text primary key, -- YouTube video id
  title text not null,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  starts_at timestamptz,
  venue text,
  status text not null default 'upcoming' check (status in ('upcoming', 'past')),
  created_at timestamptz not null default now()
);

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  event_id text not null,
  name text not null check (char_length(name) <= 100),
  email text not null check (char_length(email) <= 254),
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) <= 100),
  email text not null check (char_length(email) <= 254),
  type text not null check (type in ('Booking', 'Sponsorship', 'Other')),
  message text not null check (char_length(message) <= 2000),
  created_at timestamptz not null default now()
);

create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) <= 40),
  text text not null check (char_length(text) <= 280),
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price_kes integer not null check (price_kes >= 0), -- server is price authority
  sizes text[] not null default '{}',
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id),
  total_kes integer not null check (total_kes >= 0),
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'refunded')),
  aggregator_ref text unique, -- idempotency: duplicate callbacks ignored
  created_at timestamptz not null default now()
);

create table if not exists public.entitlements (
  user_id uuid not null references auth.users (id) on delete cascade,
  content_id text not null,
  granted_at timestamptz not null default now(),
  primary key (user_id, content_id)
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor uuid,
  action text not null,
  detail jsonb not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.episodes enable row level security;
alter table public.events enable row level security;
alter table public.rsvps enable row level security;
alter table public.messages enable row level security;
alter table public.chat_messages enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.entitlements enable row level security;
alter table public.audit_logs enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

-- Public reads
create policy "episodes public read" on public.episodes for select using (true);
create policy "events public read" on public.events for select using (true);
create policy "products public read" on public.products for select using (active);
create policy "chat public read" on public.chat_messages for select using (true);

-- Writes go through server routes (service role) with validation + rate limits.
-- No anon insert policies: rsvps/messages/chat inserts are server-only.

-- Owner/admin
create policy "profiles self read" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "orders owner read" on public.orders for select using (user_id = auth.uid() or public.is_admin());
create policy "entitlements owner read" on public.entitlements for select using (user_id = auth.uid() or public.is_admin());
create policy "rsvps admin read" on public.rsvps for select using (public.is_admin());
create policy "messages admin read" on public.messages for select using (public.is_admin());
create policy "audit admin read" on public.audit_logs for select using (public.is_admin());
create policy "episodes admin write" on public.episodes for all using (public.is_admin()) with check (public.is_admin());
create policy "events admin write" on public.events for all using (public.is_admin()) with check (public.is_admin());
create policy "products admin write" on public.products for all using (public.is_admin()) with check (public.is_admin());

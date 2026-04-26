-- My AI Desk — per-user blackboard (workflow canvas)
-- Run this in Supabase → SQL Editor → New query, then click Run.

create table if not exists public.user_boards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  data jsonb not null default '{"nodes":[],"edges":[],"viewport":{"x":0,"y":0,"zoom":1}}'::jsonb,
  updated_at timestamptz not null default now(),
  unique (user_id)
);

create index if not exists idx_user_boards_user on public.user_boards (user_id);

alter table public.user_boards enable row level security;

drop policy if exists "Users can read own board" on public.user_boards;
create policy "Users can read own board"
  on public.user_boards
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own board" on public.user_boards;
create policy "Users can insert own board"
  on public.user_boards
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own board" on public.user_boards;
create policy "Users can update own board"
  on public.user_boards
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own board" on public.user_boards;
create policy "Users can delete own board"
  on public.user_boards
  for delete
  using (auth.uid() = user_id);

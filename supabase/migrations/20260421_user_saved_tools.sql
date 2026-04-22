-- My AI Desk — saved tools per user
-- Run this in Supabase → SQL Editor → New query, then click Run.

create table if not exists public.user_saved_tools (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tool_id text not null,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  unique (user_id, tool_id)
);

create index if not exists idx_user_saved_tools_user_position
  on public.user_saved_tools (user_id, position);

alter table public.user_saved_tools enable row level security;

drop policy if exists "Users can read own saved tools" on public.user_saved_tools;
create policy "Users can read own saved tools"
  on public.user_saved_tools
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own saved tools" on public.user_saved_tools;
create policy "Users can insert own saved tools"
  on public.user_saved_tools
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own saved tools" on public.user_saved_tools;
create policy "Users can update own saved tools"
  on public.user_saved_tools
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own saved tools" on public.user_saved_tools;
create policy "Users can delete own saved tools"
  on public.user_saved_tools
  for delete
  using (auth.uid() = user_id);

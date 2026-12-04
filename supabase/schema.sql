-- QB database setup. Run this entire file in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  platform text not null default 'Custom' check (platform in ('LeetCode','Codeforces','CodeChef','Custom')),
  difficulty text not null default 'Medium' check (difficulty in ('Easy','Medium','Hard')),
  topics text[] not null default '{}',
  year integer,
  url text,
  created_by uuid references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.user_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  status text not null default 'unsolved' check (status in ('unsolved','attempted','solved')),
  notes text,
  updated_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

create table if not exists public.bookmarks (
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

alter table public.questions enable row level security;
alter table public.user_progress enable row level security;
alter table public.bookmarks enable row level security;

-- Visitors can read the question bank. No client account can create or edit questions.
drop policy if exists "Read shared and own questions" on public.questions;
create policy "Read question bank" on public.questions
for select to anon, authenticated using (true);

drop policy if exists "Create own questions" on public.questions;
drop policy if exists "Update own questions" on public.questions;
drop policy if exists "Delete own questions" on public.questions;

drop policy if exists "Manage own progress" on public.user_progress;
create policy "Manage own progress" on public.user_progress
for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "Manage own bookmarks" on public.bookmarks;
create policy "Manage own bookmarks" on public.bookmarks
for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create index if not exists questions_created_by_idx on public.questions(created_by);
create index if not exists user_progress_user_status_idx on public.user_progress(user_id, status);

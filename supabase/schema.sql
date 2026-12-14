-- Legacy schema retained for existing records. Current question sets require no database setup.
create extension if not exists pgcrypto;

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  source_tag text unique,
  sheet_number integer not null check (sheet_number between 1 and 5),
  question_number integer not null check (question_number > 0),
  course_outcome text not null,
  topics text[] not null default '{}',
  question_image_url text,
  answer_image_url text,
  year integer not null default 2026,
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

create unique index if not exists questions_source_tag_uidx on public.questions(source_tag);
create index if not exists questions_sheet_question_idx on public.questions(sheet_number, question_number);
create index if not exists user_progress_user_status_idx on public.user_progress(user_id, status);

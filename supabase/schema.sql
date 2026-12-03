-- QB database setup. Run this entire file in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  platform text not null check (platform in ('LeetCode','Codeforces','CodeChef','Custom')),
  difficulty text not null check (difficulty in ('Easy','Medium','Hard')),
  topics text[] not null default '{}',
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

-- Everyone signed in can read shared questions and their own custom questions.
drop policy if exists "Read shared and own questions" on public.questions;
create policy "Read shared and own questions" on public.questions
for select to authenticated using (created_by is null or created_by = auth.uid());

drop policy if exists "Create own questions" on public.questions;
create policy "Create own questions" on public.questions
for insert to authenticated with check (created_by = auth.uid());

drop policy if exists "Update own questions" on public.questions;
create policy "Update own questions" on public.questions
for update to authenticated using (created_by = auth.uid()) with check (created_by = auth.uid());

drop policy if exists "Delete own questions" on public.questions;
create policy "Delete own questions" on public.questions
for delete to authenticated using (created_by = auth.uid());

drop policy if exists "Manage own progress" on public.user_progress;
create policy "Manage own progress" on public.user_progress
for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "Manage own bookmarks" on public.bookmarks;
create policy "Manage own bookmarks" on public.bookmarks
for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create index if not exists questions_created_by_idx on public.questions(created_by);
create index if not exists questions_platform_idx on public.questions(platform);
create index if not exists questions_difficulty_idx on public.questions(difficulty);
create index if not exists user_progress_user_status_idx on public.user_progress(user_id, status);

-- Shared starter set. Safe to run more than once.
insert into public.questions (title, platform, difficulty, topics, url, created_by)
select v.title, v.platform, v.difficulty, v.topics, v.url, null
from (values
  ('Two Sum','LeetCode','Easy',array['Array','Hash Map'],'https://leetcode.com/problems/two-sum/'),
  ('Valid Parentheses','LeetCode','Easy',array['String','Stack'],'https://leetcode.com/problems/valid-parentheses/'),
  ('Merge Two Sorted Lists','LeetCode','Easy',array['Linked List','Recursion'],'https://leetcode.com/problems/merge-two-sorted-lists/'),
  ('Best Time to Buy and Sell Stock','LeetCode','Easy',array['Array','Dynamic Programming'],'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/'),
  ('Binary Search','LeetCode','Easy',array['Array','Binary Search'],'https://leetcode.com/problems/binary-search/'),
  ('Maximum Subarray','LeetCode','Medium',array['Array','Dynamic Programming'],'https://leetcode.com/problems/maximum-subarray/'),
  ('3Sum','LeetCode','Medium',array['Array','Two Pointers'],'https://leetcode.com/problems/3sum/'),
  ('Product of Array Except Self','LeetCode','Medium',array['Array','Prefix Sum'],'https://leetcode.com/problems/product-of-array-except-self/'),
  ('Climbing Stairs','LeetCode','Easy',array['Dynamic Programming'],'https://leetcode.com/problems/climbing-stairs/'),
  ('Number of Islands','LeetCode','Medium',array['Graph','DFS','BFS'],'https://leetcode.com/problems/number-of-islands/'),
  ('A. Watermelon','Codeforces','Easy',array['Math','Implementation'],'https://codeforces.com/problemset/problem/4/A'),
  ('A. Way Too Long Words','Codeforces','Easy',array['Strings','Implementation'],'https://codeforces.com/problemset/problem/71/A'),
  ('A. Team','Codeforces','Easy',array['Greedy','Implementation'],'https://codeforces.com/problemset/problem/231/A'),
  ('A. Bit++','Codeforces','Easy',array['Implementation'],'https://codeforces.com/problemset/problem/282/A'),
  ('A. Next Round','Codeforces','Easy',array['Sorting','Implementation'],'https://codeforces.com/problemset/problem/158/A'),
  ('A. Domino piling','Codeforces','Easy',array['Math','Greedy'],'https://codeforces.com/problemset/problem/50/A'),
  ('A. Beautiful Matrix','Codeforces','Easy',array['Implementation'],'https://codeforces.com/problemset/problem/263/A'),
  ('A. Helpful Maths','Codeforces','Easy',array['Strings','Sorting'],'https://codeforces.com/problemset/problem/339/A'),
  ('A. Word Capitalization','Codeforces','Easy',array['Strings'],'https://codeforces.com/problemset/problem/281/A'),
  ('A. Petya and Strings','Codeforces','Easy',array['Strings','Implementation'],'https://codeforces.com/problemset/problem/112/A'),
  ('FLOW001 - Add Two Numbers','CodeChef','Easy',array['Basic Math','Implementation'],'https://www.codechef.com/problems/FLOW001'),
  ('INTEST - Enormous Input Test','CodeChef','Easy',array['Implementation','Fast I/O'],'https://www.codechef.com/problems/INTEST'),
  ('FLOW006 - Sum of Digits','CodeChef','Easy',array['Math','Loops'],'https://www.codechef.com/problems/FLOW006'),
  ('LAPIN - Lapindromes','CodeChef','Easy',array['Strings','Frequency'],'https://www.codechef.com/problems/LAPIN')
) as v(title, platform, difficulty, topics, url)
where not exists (
  select 1 from public.questions q where q.title = v.title and q.platform = v.platform and q.created_by is null
);
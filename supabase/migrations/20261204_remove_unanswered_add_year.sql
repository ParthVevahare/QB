-- QB cleanup and year-filter migration
-- Removes the 24 listed imported questions that do not have answer code.
-- Progress rows are removed automatically by the existing ON DELETE CASCADE FK.
delete from public.questions
where lower(title) in (
  'a. word capitalization',
  'flow006 - sum of digits',
  'a. petya and strings',
  'a. watermelon',
  'best time to buy and sell stock',
  'a. domino piling',
  'a. helpful maths',
  'climbing stairs',
  'number of islands',
  'lapin - lapindromes',
  'maximum subarray',
  'intest - enormous input test',
  'a. bit++',
  'valid parentheses',
  'a. way too long words',
  'two sum',
  'flow001 - add two numbers',
  'a. beautiful matrix',
  'a. team',
  'merge two sorted lists',
  '3sum',
  'product of array except self',
  'a. next round',
  'binary search'
);

-- Stores the original publication/contest year for the Year filter.
alter table public.questions
  add column if not exists year integer;

create index if not exists questions_year_idx on public.questions(year)
where year is not null;

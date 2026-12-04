-- QB cleanup migration
-- Removes the 24 imported questions that do not have answer code.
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


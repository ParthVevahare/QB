-- QB cleanup: remove the original shared sample questions.
-- This removes rows inserted by the starter dataset (created_by is null).
delete from public.questions where created_by is null;

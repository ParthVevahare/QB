-- Use standalone answer images so each question displays only its own drawing.
-- Keep the submitted Sheet 3 Question 2 drawing visible with a dimension warning; its sheet says Ø40 mm × 65 mm while the prompt asks Ø50 mm × 70 mm.
BEGIN;

UPDATE public.questions SET answer_image_url = '/answers/s1-q1.svg' WHERE source_tag = 'S1-Q1';
UPDATE public.questions
SET question_image_url = '/question-figures/s1-q2.svg', answer_image_url = '/answers/s1-q2.svg'
WHERE source_tag = 'S1-Q2';
UPDATE public.questions SET answer_image_url = NULL WHERE source_tag IN ('S2-Q1', 'S2-Q2');
UPDATE public.questions SET answer_image_url = '/answers/s2-q3.svg' WHERE source_tag = 'S2-Q3';
UPDATE public.questions SET answer_image_url = '/answers/s2-q4.svg' WHERE source_tag = 'S2-Q4';
UPDATE public.questions SET answer_image_url = '/answers/s3-q1.svg' WHERE source_tag = 'S3-Q1';
UPDATE public.questions SET answer_image_url = '/answers/s3-q2.svg' WHERE source_tag = 'S3-Q2';
UPDATE public.questions SET answer_image_url = '/answers/s4-q1.svg' WHERE source_tag = 'S4-Q1';
UPDATE public.questions SET answer_image_url = '/answers/s4-q2.svg' WHERE source_tag = 'S4-Q2';
UPDATE public.questions SET answer_image_url = '/answers/s5-q1.svg' WHERE source_tag = 'S5-Q1';
UPDATE public.questions SET answer_image_url = '/answers/s5-q2.svg' WHERE source_tag = 'S5-Q2';

COMMIT;

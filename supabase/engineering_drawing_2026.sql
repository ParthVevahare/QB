-- Replace the previous programming question set with the Engineering Drawing questions.
-- Existing progress and bookmark rows cascade away when the old questions are deleted.
BEGIN;

ALTER TABLE public.questions
  ADD COLUMN IF NOT EXISTS source_tag text,
  ADD COLUMN IF NOT EXISTS sheet_number integer,
  ADD COLUMN IF NOT EXISTS year integer,
  ADD COLUMN IF NOT EXISTS question_number integer,
  ADD COLUMN IF NOT EXISTS course_outcome text,
  ADD COLUMN IF NOT EXISTS question_image_url text,
  ADD COLUMN IF NOT EXISTS answer_image_url text;

DELETE FROM public.questions;

ALTER TABLE public.questions
  DROP COLUMN IF EXISTS platform,
  DROP COLUMN IF EXISTS difficulty,
  DROP COLUMN IF EXISTS module,
  DROP COLUMN IF EXISTS topic,
  DROP COLUMN IF EXISTS ese_marks;

DROP INDEX IF EXISTS questions_source_tag_uidx;
CREATE UNIQUE INDEX questions_source_tag_uidx
  ON public.questions (source_tag);
CREATE INDEX IF NOT EXISTS questions_sheet_question_idx
  ON public.questions (sheet_number, question_number);

INSERT INTO public.questions
  (source_tag, title, sheet_number, question_number, course_outcome, topics, question_image_url, answer_image_url, year)
VALUES
  ('S1-Q1', 'Figure shows a pictorial view of the object. Draw (a) the plan and (b) the elevation in the direction of arrow X using the first-angle method of projection.', 1, 1, 'CO 1', ARRAY['Orthographic projection', 'First-angle projection']::text[], '/question-figures/s1-q1.svg', '/answers/engineering-drawing-1.svg#s1-q1', 2026),
  ('S1-Q2', 'Figure shows a pictorial view of the object. Using the first-angle method of projection, draw (i) the sectional front view along A–A, (ii) the top view, and (iii) the left-hand side view.', 1, 2, 'CO 1', ARRAY['Sectional orthographic projection', 'First-angle projection']::text[], NULL, '/answers/engineering-drawing-1.svg#s1-q2', 2026),
  ('S2-Q1', 'Draw the projections of an 85 mm long line AB. Its plan measures 60 mm and its elevation measures 70 mm. Find its inclinations with reference planes. End A is on HP and 20 mm in front of VP.', 2, 1, 'CO 2', ARRAY['Projection of lines']::text[], NULL, '/answers/engineering-drawing-1.svg#s2-q1', 2026),
  ('S2-Q2', 'Line AB makes an angle of 30° with VP. Its plan measures 70 mm and is inclined at 45° to XY. Draw its projections if end A is 20 mm away from both reference planes. Find its true length and inclination with HP.', 2, 2, 'CO 2', ARRAY['Projection of lines']::text[], NULL, '/answers/engineering-drawing-1.svg#s2-q2', 2026),
  ('S2-Q3', 'A regular pentagonal plane of 40 mm side has side AB in VP. Draw its projections if the plane is inclined at 40° to VP.', 2, 3, 'CO 2', ARRAY['Projection of planes', 'Regular polygons']::text[], NULL, '/answers/engineering-drawing-2.svg#s2-q3', 2026),
  ('S2-Q4', 'An equilateral triangular plane of 70 mm has one side in VP. The plane is inclined so that its front view appears as a right-angled triangle. Find the inclination of the plane with VP.', 2, 4, 'CO 2', ARRAY['Projection of planes', 'Regular polygons']::text[], NULL, '/answers/engineering-drawing-2.svg#s2-q4', 2026),
  ('S3-Q1', 'A hexagonal prism of 35 mm edge of base 25 mm and axis length 70 mm is having an edge of base in HP, and the rectangular face containing that edge is inclined at 30° to HP. Draw the projections.', 3, 1, 'CO 3', ARRAY['Projection of solids', 'Prisms']::text[], NULL, '/answers/engineering-drawing-2.svg#s3-q1', 2026),
  ('S3-Q2', 'A cylinder has a 50 mm base diameter and a 70 mm axis length, with its axis inclined at 30° to VP. Draw its projections when it rests on one of the circumference points of its base in VP.', 3, 2, 'CO 3', ARRAY['Projection of solids', 'Cylinders']::text[], NULL, '/answers/engineering-drawing-2.svg#s3-q2', 2026),
  ('S4-Q1', 'A cylinder of 40 mm diameter and 60 mm length rests on its base on HP. It is cut by a section plane perpendicular to VP, inclined at 45° to HP, and passing through the midpoint of the axis. Draw the front view, sectional top view, and development of the cut cylinder’s lateral surface.', 4, 1, 'CO 4', ARRAY['Sections of solids', 'Lateral surface development', 'Cylinders']::text[], NULL, '/answers/engineering-drawing-3.svg#s4-q1', 2026),
  ('S4-Q2', 'A square pyramid with a 40 mm base edge and 70 mm axis rests on its base, with one base edge perpendicular to VP. It is cut by an AIP that bisects the axis and is inclined at 45° to HP. Draw the front view, sectional top view, and development of the lateral surface.', 4, 2, 'CO 4', ARRAY['Sections of solids', 'Lateral surface development', 'Pyramids']::text[], NULL, '/answers/engineering-drawing-3.svg#s4-q2', 2026),
  ('S5-Q1', 'The figure shows the front view and top view of an object. Draw its isometric drawing about origin O.', 5, 1, 'CO 5', ARRAY['Isometric drawing']::text[], '/question-figures/s5-q1.svg', '/answers/engineering-drawing-3.svg#s5-q1', 2026),
  ('S5-Q2', 'The figure shows the front view and side view of an object. Draw its isometric view about origin O.', 5, 2, 'CO 5', ARRAY['Isometric drawing']::text[], '/question-figures/s5-q2.svg', '/answers/engineering-drawing-3.svg#s5-q2', 2026)
ON CONFLICT (source_tag) DO UPDATE SET
  title = EXCLUDED.title,
  sheet_number = EXCLUDED.sheet_number,
  question_number = EXCLUDED.question_number,
  course_outcome = EXCLUDED.course_outcome,
  topics = EXCLUDED.topics,
  question_image_url = EXCLUDED.question_image_url,
  answer_image_url = EXCLUDED.answer_image_url,
  year = EXCLUDED.year;

COMMIT;

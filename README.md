# QB — Engineering Drawing Questions

A focused question bank for first-year Engineering Drawing practice, with sheet and course-outcome filters, answer drawings, and optional personal progress tracking.

## Features
- Browse the 12 problems from Sheets 1–5
- View source figures where the academic sheet includes them
- Open the matching submitted answer drawing for every question
- Search questions and topics; filter by sheet, topic, course outcome, and progress status
- Sign in optionally to save personal progress
- Responsive dashboard with light and dark themes
- Question records are maintained by the workspace owner in Supabase

## Stack
- Next.js 15 + React 19 + TypeScript
- Supabase Auth + PostgreSQL + Row Level Security
- Vercel deployment

## Local setup
1. Install Node.js 20.9 or newer.
2. Clone this repository and run `npm install`.
3. Create a Supabase project.
4. In Supabase SQL Editor, run `supabase/schema.sql`.
5. Run `supabase/engineering_drawing_2026.sql` to load the question set and answer-image paths.
6. Run `supabase/migrations/20261211_fix_ed_answer_drawings.sql` to update individual image paths and clear answer drawings that do not match their prompt.
7. Copy `.env.example` to `.env.local` and fill in your Supabase Project URL and publishable/anon key.
8. Run `npm run dev` and open http://localhost:3000.

The Engineering Drawing import replaces the old programming questions. Existing question progress and bookmarks are removed with those question rows because their records reference the old question IDs.

## Course outcomes
- CO 1: Visualize and draw orthographic projections and sectional views.
- CO 2: Visualize and draw projections of lines and planes.
- CO 3: Draw projections of regular solids.
- CO 4: Draw sectional views and lateral developments of regular solids.
- CO 5: Visualize and draw isometric drawings.

## Supabase settings
For optional accounts, enable Email under Authentication > Providers. Add your deployed URL to Authentication > URL Configuration > Redirect URLs. Visitors can browse without an account; signing in saves personal progress.

## Deploy to Vercel
Import this repository into Vercel, add the variables from `.env.example`, and deploy. Add the production URL to Supabase's Site URL and Redirect URLs.

# QB — Programming Question Bank

A dark, simple programming question bank with optional accounts for personal progress tracking.

## Features
- Browse the question bank without signing in
- Optional email/password accounts
- Signed-in users can save their own question progress
- Search questions and topics
- Responsive dark dashboard
- Question creation is intentionally disabled for regular users; the workspace owner manages question records in Supabase

## Stack
- Next.js 15 + React 19 + TypeScript
- Supabase Auth + PostgreSQL + Row Level Security
- Vercel deployment

## Local setup
1. Install Node.js 20.9 or newer.
2. Clone this repository and run `npm install`.
3. Create a Supabase project.
4. In Supabase SQL Editor, run the complete `supabase/schema.sql` file.
5. Copy `.env.example` to `.env.local` and fill in your Supabase Project URL and publishable/anon key.
6. Run `npm run dev` and open http://localhost:3000.

If you are upgrading the original QB deployment, run `supabase/schema.sql` first, then run `supabase/remove-placeholder-questions.sql` once to clear the old sample rows.

To add the December 2025 SPM ESE questions (Sets P, R, and S), run `supabase/spm_ese_dec2025.sql` in the Supabase SQL Editor after the schema is set up. Their C solutions and supplied sample cases are included in the app under `lib/answers.ts` and `lib/examples.ts`.

## Supabase settings
For optional email/password accounts, enable Email under Authentication > Providers. Add your deployed Vercel URL to Authentication > URL Configuration > Redirect URLs. Users can browse without an account; signing in is only needed to save personal progress.

## Deploy to Vercel
Import this GitHub repository into Vercel, add the two environment variables from `.env.example`, and deploy. Add the production URL to Supabase's Site URL and Redirect URLs.

## Security model
The question bank is readable by visitors. Regular client users have no insert, update, or delete policy for questions. Personal progress and bookmarks are scoped to `auth.uid()`. Add or maintain question records from the Supabase dashboard as the workspace owner.

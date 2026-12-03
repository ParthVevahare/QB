# QB — Programming Question Bank

A dark, multi-user coding practice tracker built with Next.js and Supabase.

## Features
- Email/password accounts
- Shared starter questions for LeetCode, Codeforces and CodeChef
- Private custom questions per account
- Per-user solved / attempted / unsolved tracking
- Search and filters by platform, difficulty, status and topic
- Responsive dark dashboard

## Stack
- Next.js 15 + React 19 + TypeScript
- Supabase Auth + PostgreSQL + Row Level Security
- Vercel deployment

## Local setup
1. Install Node.js 20.9 or newer.
2. Clone this repository and run `npm install`.
3. Create a Supabase project.
4. In Supabase SQL Editor, run the complete `supabase/schema.sql` file.
5. Copy `.env.example` to `.env.local` and fill in your Supabase Project URL and anon/publishable key.
6. Run `npm run dev` and open http://localhost:3000.

## Supabase settings
For email/password authentication, enable Email under Authentication > Providers. For a quick development test, you may disable email confirmation; enable confirmation for production. Add your deployed Vercel URL to Authentication > URL Configuration > Redirect URLs.

## Deploy to Vercel
Import this GitHub repository into Vercel, add the two environment variables from `.env.example`, and deploy. Add the production URL to Supabase's Site URL and Redirect URLs.

## Security model
Shared questions have `created_by = null`. User-created questions belong to their creator. RLS allows authenticated users to read shared questions and their own questions only. Progress and bookmarks are scoped to `auth.uid()`.

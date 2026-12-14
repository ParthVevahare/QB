# QB — Question Bank

QB includes Applied Maths - I and Engineering Physics. The home page opens Maths. Students can search previous exam questions, filter by paper, marks and topic, and reveal worked solutions. The sidebar follows the active filters.

## Local setup

1. Install Node.js 20.9 or newer and run `npm install`.
2. For optional sign-in, copy `.env.example` to `.env.local` and add your Supabase URL and publishable key.
3. Run `npm run dev` and open http://localhost:3000.

The questions are bundled in `lib/maths.ts` and `lib/physics.ts`. Signed-in progress is stored per user in the current browser. No SQL import is required.

## Supabase settings
For optional accounts, enable Email under Authentication > Providers. Add your deployed URL to Authentication > URL Configuration > Redirect URLs. Visitors can browse without an account; signing in saves personal progress.

## Deploy to Vercel
Import this repository into Vercel, add the variables from `.env.example`, and deploy. Add the production URL to Supabase's Site URL and Redirect URLs.

# QB — Question Bank

QB opens Engineering Physics with 13 ESE 2025 and 7 ESE 2024 entries. The 2024 selection includes five complete parts, a fibre profile exercise adapted from Q1(iii) and the probability excerpt from Q3(ii). Marks refer to the original parts. Students can search previous exam questions, filter by paper, marks and topic, and reveal worked solutions. The sidebar follows the active filters.

## Local setup

1. Install Node.js 20.9 or newer and run `npm install`.
2. For optional sign-in, copy `.env.example` to `.env.local` and add your Supabase URL and publishable key.
3. Run `npm run dev` and open http://localhost:3000.

The questions are bundled in `lib/physics.ts`. Progress and bookmarks are stored separately for guests and each account in the current browser. No SQL import is required.

## Supabase settings
For optional accounts, enable Email under Authentication > Providers. Add your deployed URL to Authentication > URL Configuration > Redirect URLs. Visitors can browse without an account; signing in switches to separate local progress.

## Deploy to Vercel
Import this repository into Vercel, add the variables from `.env.example`, and deploy. Add the production URL to Supabase's Site URL and Redirect URLs.


## Study and verification

Press / to search. Combine topics, marks, paper, progress and saved questions, then start a random set of up to five matches. Exam mode keeps a single draft per browser tab.

Use npm ci, npm run lint and npm run build. Run npm start to serve the production build at http://localhost:3000. Use a current Node.js 22 or 24 installation.

For the optional regression suite, install Google Chrome and run npm install --no-save --package-lock=false playwright axe-core in the extracted project. With the local production server running on port 3000 and optional sign-in unconfigured, run node tests/browser.cjs. The fresh browser context does not use your real profile. Screenshots go into tests/screens. Review the printed axe results separately from the functional assertions.

See FRONTEND-AUDIT.md for test coverage and limitations.

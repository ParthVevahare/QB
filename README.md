# QB — Engineering question bank

The six subject tabs contain 824 distinct study entries. Chemistry remains the default. Each subject has its own filters, progress and exam draft. The bank is bundled locally and needs no database migration.

| Subject | Entries | Coverage |
| --- | ---: | --- |
| Chemistry | 48 | Five papers |
| Applied Maths I | 37 | ESE and KT 2025 |
| Engineering Physics | 69 | 65 syllabus-aligned entries and four explicitly labelled earlier-syllabus questions |
| Basic Electrical Engineering | 460 | 469 source occurrences with nine repeated entries consolidated |
| Engineering Drawing | 60 | Five sheets and six exam sets with drawing procedures and PDFs |
| SPM | 150 | 123 C exercises with answers and 27 worked theory answers |

## Answer PDFs and topics

Open a solution in practice or exam review to view or download its individual PDF. The 364 non-BEE entries use public/answer-pdfs. Drawing paths and previews are mapped in lib/drawing.json. Other filenames use the stable question ID. Supplementary filter topics in lib/answer-topics.json use the same IDs. Theory responses in lib/theory-answers.json use a leading > for preformatted lines.

Run node tests/answers.cjs to verify coverage, topic filtering and PDF paths.

## Chemistry


FY BTech, R-2025 (316U06C103). The bank has 48 individually searchable parts. KT 2026 and ESE 2025 A (SVU2025) include all choices. ESE 2026 and ESE 2025 B (SVU2023) contain only the matching water questions. ESE 2024 (116U06C103, pages 9–10 of the Semester II collection) includes seven matching parts on water treatment and green chemistry.

The questions are paraphrased for study. Solutions are independently worked and are not an official marking scheme. Labels split some multi-part prompts for practice. Marks are shown for a group when the scan gives no separate allocation. The ESE 2025 B (SVU2023) paper's ambiguous sulfate entry has two readings.

Edit questions and solutions in `lib/chemistry.ts`, exam instructions in `lib/exam-papers.ts` and schematics in `components/chemistry-figure.tsx`. Progress is stored locally per account and question. No SQL import is required.

## Local setup

1. Install Node.js 20.9 or newer and run `npm install`.
2. For optional sign-in, copy `.env.example` to `.env.local` and add your Supabase URL and publishable key.
3. Run `npm run dev` and open http://localhost:3000.


## Supabase settings
For optional accounts, enable Email under Authentication > Providers. Add your deployed URL to Authentication > URL Configuration > Redirect URLs. Visitors can browse without an account; signing in switches to separate local progress.

## Deploy to Vercel
Import this repository into Vercel, add the variables from `.env.example`, and deploy. Add the production URL to Supabase's Site URL and Redirect URLs.


## Study and verification

Press / to search. Combine topics, type, unit, progress and saved questions, then start a random set of up to five matches. Exam mode keeps a separate draft per subject in each browser tab.

Use npm ci, npm run lint and npm run build. Run npm start to serve the production build at http://localhost:3000. Use a current Node.js 22 or 24 installation.

For the optional regression suite, install Google Chrome and run npm install --no-save --package-lock=false playwright axe-core in the extracted project. With the local production server running on port 3000 and optional sign-in unconfigured, run node tests/browser.cjs. The fresh browser context does not use your real profile. Screenshots go into tests/screens. Review the printed axe results separately from the functional assertions.

See FRONTEND-AUDIT.md for test coverage and limitations.

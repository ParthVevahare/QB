# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

First-year engineering students practicing Engineering Drawing who want a focused place to find sheet problems and track their own progress.

## Product Purpose

QB is an Engineering Drawing question bank. Visitors browse the shared questions and available source figures. Answer drawings stay hidden until requested; signed-in users can save personal progress.

## Positioning

A course-specific drawing practice bank organized around sheets, topics, and course outcomes.

## Operating Context

Users browse by sheet, course outcome, topic, or progress status; open a question to read its full prompt and inspect its reference and answer drawings. The workspace owner maintains question records in Supabase.

## Capabilities and Constraints

- Visitors can browse without an account.
- Email/password accounts are optional and allow each user to save personal question progress.
- Users can search questions and topics and filter by sheet, topic, course outcome, and status.
- Regular users cannot create or edit shared questions.
- The app uses Next.js, React, TypeScript, Supabase Auth, and PostgreSQL with row-level security.

## Brand Commitments

- Product name: QB — Engineering Drawing Questions.
- Keep the interface readable for long prompts and detailed drawing images.

## Evidence on Hand

- Question text: ED ACAD Aug Dec 2026.pdf.
- Submitted answers: Sheet 1–5 answer PDFs.
- Feature implementation: app/page.tsx and app/questions/[id]/page.tsx.
- Database structure: supabase/schema.sql.

## Product Principles

- Make it quick to find a question by sheet and topic.
- Keep source figures readable and reveal verified answer drawings only on request.
- Let people browse before asking them to create an account.
- Keep shared question management under the workspace owner's control.

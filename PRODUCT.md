# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People practicing programming problems who want a focused place to find questions and keep track of their own progress.

## Product Purpose

QB is a programming question bank. It lets visitors browse the shared question list and lets signed-in users save their personal progress. Success means finding a useful problem quickly and keeping an accurate view of what is not started, in progress, or completed.

## Positioning

No unique market position has been confirmed. QB combines a shared question bank with optional personal progress tracking.

## Operating Context

Users browse the question bank, search by title or topic, filter by progress status, open a problem on its source site, and optionally sign in to save progress. Question records are maintained by the workspace owner in Supabase.

## Capabilities and Constraints

- Visitors can browse without an account.
- Email/password accounts are optional and allow each user to save personal question progress.
- Users can search questions and topics and filter by progress status.
- Regular users cannot create or edit shared questions.
- The app uses Next.js, React, TypeScript, Supabase Auth, and PostgreSQL with row-level security.
- Preserve current behavior and content while redesigning the interface.

## Brand Commitments

- Product name: QB.
- Design inspiration named by the user: Codeforces and Reddit.

## Evidence on Hand

- Product and setup details: README.md.
- Feature implementation: app/page.tsx.
- Current visual implementation: app/globals.css.
- Database structure and access policies: supabase/schema.sql.
- No testimonials, usage statistics, customer stories, or supplied brand assets were found. Do not invent them.

## Product Principles

- Make finding the next useful practice problem quick.
- Keep personal progress easy to scan and update.
- Let people browse before asking them to create an account.
- Keep shared question management under the workspace owner's control.

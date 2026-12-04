---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# QB home — Question bank

## Mode

Operate

## Purpose

Make it quick to find a programming problem, read its topics, update personal progress, and open the source problem.

## Preserve

- Visitors can browse without signing in.
- Existing email/password sign-in and account creation.
- Search across question titles and topics.
- Filter by all, solved, attempted, or unsolved status.
- Signed-in users can update the question status; guests are invited to sign in to track it.
- Existing sidebar destinations, external problem links, notices, authentication errors, loading and empty states.
- The workspace owner remains responsible for maintaining question records.

## Audience and scene

Someone sits down to practice programming, has a growing question list, and needs to choose the next item without losing track of prior attempts. They may browse as a guest and sign in when personal progress becomes useful.

## Grounded visual directions

1. Codeforces problemset and standings: dense, precise problem rows and status colors.
2. Reddit reading hierarchy: a strong title followed by compact topic and context metadata; no voting or comments.
3. ICPC scoreboard: stable columns and readable progress states.
4. Competitive-programming editorial pamphlet: concise entries and technical annotation.
5. Mathematical journal index: clear subject labels and measured typography.
6. Airline boarding pass and gate board: fixed-column information, clear status signals, and a visible in-place change.
7. Library subject cards: calm taxonomy and scan-first title hierarchy.

## Direction contract

THESIS: Keep QB a question bank first. A fixed-column list puts titles, topics, personal status and the open action in a quick, predictable scan.

OWN-WORLD: The selected form is a competitive-programming problem index with editorial reading hierarchy. Use a crisp blue-white canvas, compact problem rows, clear rules and quiet data labels. Geist carries the interface; Neue Metana may be used for titles when locally installed under its personal-use license. Blue marks actions and selection, green means completed, and a restrained orange flash marks a changed row. Keep status labels visible so color is never the only signal.

STORY: A visitor arrives to practice, finds a question by its title or topics, checks its status and opens it. A signed-in visitor updates progress; a guest can browse and choose to sign in when tracking becomes useful.

FIRST VIEWPORT: A light navigation rail holds QB, Dashboard, Question bank and Progress. The cool-white main area opens with a clear page title, account action and compact progress totals. Search and the status filter sit directly above a wide, stable table. Rows align question title, topic context, status control and external open action. The orange change signal stays on its row and clears after a short glance.

FORM: Competitive-programming problem index, drawing on Codeforces scanability and Reddit's clear title-to-metadata hierarchy. Status changes remain visible within stable rows, per the user's selected direction.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

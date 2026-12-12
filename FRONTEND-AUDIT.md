# QB frontend audit

Reviewed against GitHub main at `22ce5c2`. The interface is a study tool. The design keeps course content in the collection and question views so the same navigation, type and winter palette can serve other subjects.

## Findings before changes

**Implementation integrity failed the initial review.** The same collection title occupied a sidebar, breadcrumb and heading. Theme rules differed across routes, and fixed colours bypassed the palette. The existing modal keyboard handling, locally hosted type, pagination and on-demand solution reveal were worth preserving.

| Dimension | Score out of 4 | Evidence |
| --- | ---: | --- |
| Accessibility | 2 | Dark-mode caption text inherited the light foreground on white paper. |
| Performance | 3 | Paged rows and on-demand answers limited initial work. Large drawings still use original image files. |
| Theming | 2 | A saved preference existed, but the switch was confined to the dashboard. |
| Responsive design | 2 | The 760px table minimum and sidebar competed for tablet space. |
| Implementation integrity | 2 | Redundant navigation, empty guest metrics and repeated sign-in prompts competed with question text. |
| **Total** | **11/20** | **Acceptable, with significant work needed** |

### Priorities and changes

One P1 and four P2 issues. No blocking defects were confirmed.

| Priority | Original location | Impact and resolution |
| --- | --- | --- |
| P1 | app/globals.css, lines 706–724 | White figure containers made pale captions difficult to read at night. Only the image keeps white paper. The caption uses a themed surface. |
| P2 | app/page.tsx, lines 62–80 and 435–455 | Changing modes required leaving a question. A shared keyboard-operable switch now appears on the bank, question and recovery routes. It starts from the system preference and respects a saved choice. |
| P2 | app/globals.css, lines 239–243 and 342–399 | Tablet widths forced sideways scrolling and small type. The new layout stacks topics below prompts at narrow widths and preserves the link action. |
| P2 | app/page.tsx, lines 374–510 and 643–680 | Guest progress placeholders and duplicated navigation reduced study space. The bank now uses one header, a collection heading and signed-in progress controls. |
| P2 | app/globals.css, lines 17–42 and 575–700 | Hard-coded colours and route-specific overrides caused inconsistent states. Shared semantic colours now govern both modes. The Impeccable detector flagged the remaining Geist Mono declaration during review. The interface now uses locally hosted Nunito Sans. |

## Verification

- Next.js production build and type checking passed. Git whitespace check passed.
- Chrome guest checks covered 320, 390, 768, 1024 and 1360px widths. No document overflow was observed. Search, empty results, topic filtering, opening and dismissing sign-in, theme persistence, recovery and solution reveal were exercised with a simulated empty Supabase response and the bundled exam papers.
- Automated axe scans reported no violations on the tested guest states. They do not establish complete accessibility conformance.
- The production preview without credentials displayed the bundled papers. The mobile test opened A-Q4, decoded the images, verified the linked PDF returned HTTP 200, then navigated to A-Q5 and confirmed the answer was hidden.
- No live account, OAuth exchange, password reset email, or database write was tested. No backend schema or question records changed.

## Local use

Run `npm install`, `npm run build`, then `npm start`. Without Supabase configuration the preview exposes the bundled papers only. For the full bank, use the existing environment variables described in README.md before building.

## Remaining release checks

P2 — Use `$impeccable harden` with a configured test account to check progress updates and authentication failure states. Finish with `$impeccable polish` on the longest live topic names and confirm that their selections stay distinguishable on small screens.

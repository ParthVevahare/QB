# QB redesign and verification

Based on the 15 December QB.zip supplied through the earlier workspace. The archive remains unchanged. This revision runs locally and has not been deployed.

## Decisions

| Before | After | Why |
| --- | --- | --- |
| app/page.tsx, original lines 275–285 gated local progress behind sign-in | Shared progress and bookmark controls for guests and accounts, each with separate local keys | Students can start a revision list without setup |
| app/page.tsx, original question rows shortened statements at punctuation and line limits | Full prompts wrap beneath paper, part and marks | A partial equation can change which question a student chooses |
| Five or six filters always occupied the toolbar | Search, topic and saved views stay visible. Paper, marks, progress and order expand together | Keep common actions in reach and show an active filter count |
| Search required a contiguous phrase | Match all terms in any order across source, title and topics, using Unicode normalization. Press / to search | A paper year and a formula can be combined |
| “Recently added” relied on array position | “Bank order” preserves the original order and legacy sort URL | The data has no insertion timestamps |
| Changing status could remove the open question from navigation | Include the active question until navigation and keep practice IDs stable in the URL | Changing a status or bookmark should leave a clear next step |
| No short session between browsing and a full exam | Shuffle up to five matching questions, reveal solutions on demand and review the set | Students can practise bookmarked or unfinished topics in a short break |
| Exam showed rounded-up minutes and cleared results on a single click | Seconds displayed, 30/60/120 minute choices and a confirmation before replacing answers | Students can see the final countdown and protect their work |
| Storage access could throw during a read | Protected reads, failure messages on writes and checks on restored exam state | Keep questions readable with restricted storage |

## Research applied

[Anki’s filtered decks](https://docs.ankiweb.net/manual/filtered-decks) informed practice sets built from matches. [Linear filters](https://linear.app/docs/filters) and [Notion views](https://www.notion.com/help/views-filters-and-sorts) informed combining criteria and returning from detail with the view intact. [Khan Academy’s progress model](https://support.khanacademy.org/hc/en-us/articles/115002552631-What-are-Course-and-Unit-Mastery) informed the topic breakdown. QB counts self-reported completions. It cannot infer skill mastery, question difficulty or recurrence probability from this bank.

## Visual review

Used the running original and two revised builds in Playwright with headless Chrome. The brief gave creative discretion and no approved mockup, so visual review compared rendered builds with the study goals. The original cover occupied a narrow panel. The new cover extends the existing engraved artwork across a continuous sky. Fraunces headings and Nunito Sans body copy separate wayfinding from study text. Impeccable flagged Fraunces as common. I kept it for the curved serif forms that suit this illustration.

| Check | Evidence and refinement |
| --- | --- |
| Composition | Compared the original 1280px bank and 390px phone with first and final renders. Kept subject selection and search within the opening screen. |
| Cover | At 320px the sun nearly touched the practice action. Added space, then adjusted the mountain baseline and maximum height. |
| Copy | Kept QB, attribution, subject titles and Exam mode. Added a short explanation, practice action, progress and Saved. Removed developer setup instructions from student screens. |
| Navigation | Reordered the topic picker to match keyboard order. Kept the active subject underline and separate theme control. |
| Reading | A two-line clamp remained on the first mobile build. Removed it and rechecked the complete Newton’s rings prompt. |
| Motion | MengTo-style screen-blended light folds and slow ridge movement use independent CSS transforms. Emil’s guidance informed short, interruptible pointer feedback and immediate repeated navigation. A motion control, visibility listener, intersection observer and reduced-motion rules limit animation. |
| Accessibility | Web Design Guidelines review and axe found an invalid status role on a heading during QA. Changed to a polite live heading and repeated the scans. |

## Engineering and tests

Retained Next.js 15, React, TypeScript, optional Supabase, Vercel analytics and existing data IDs. Shared study controls live in components/study.tsx. Math rendering and physics diagrams load on solution reveal. No new runtime service. Added a lockfile and ESLint configuration. Next reported 211 kB first-load JavaScript for the bank, 201 kB for question detail and 112 kB for exams. No baseline bundle reduction is claimed.

- Production build, type checking and npm run lint passed. SHA-256 comparisons matched both original data files.
- Playwright checked 320, 360, 390, 412, 600, 700, 820, 821, 1024, 1366, 1440 and 1920px widths. Both themes and reduced motion were exercised. All 37 Maths and 13 Physics solutions opened at 320px with no page overflow or KaTeX parse errors.
- Search shortcut, combined filters, empty state, bookmarking and removal, guest persistence, practice ordering, summary, filtered navigation and browser Back passed.
- Checked a short Physics exam, pause and reload, resume, answer locking, comparison, clearing with confirmation and simulated deadline expiry. Checked the invalid reset link and missing question states.
- Final axe scans returned zero violations on the light bank, dark mobile bank and an expanded Maths solution. A short 65-callback requestAnimationFrame sample averaged about 144 Hz in headless Chrome. This measures callback cadence, not sustained GPU frame rate.

## Boundaries and next work

No live Supabase credentials were supplied. OAuth, email delivery, account recovery and real signed-in persistence need a configured environment. Progress and saved questions are browser-local and guest state is shared on the same browser profile. Exam drafts live in one tab. No offline guarantee or cross-device sync. Automated tests do not certify accessibility or mathematical correctness. Physical mobile devices, Safari, Firefox, screen readers and sustained low-power performance remain untested. Prioritize those checks before release. Historical trends and adaptive scheduling would need more data and a reliable attempt history.

# Round 7: audit test

Question: does the three-layer audit (`en/references/audit.md`, `scripts/inspect.mjs`, `scripts/snapshot.mjs`) produce a useful report and a sensible recommendation on three very different targets? Three runs by fresh agents (Claude Sonnet). Each read the skill, audited and changed nothing. The final reply was the audit report.

| Target | What it tests | Tokens | Tool calls | Time | Recommended ambition |
| --- | --- | ---: | ---: | ---: | --- |
| Wayfare sign-up (the bad "before") | A weak screen with structural problems | 86,416 | 5 | 59 s | 2 Rework |
| Hacker News front page (live site, snapshot) | A live site with no code, a plain page with a strong identity | 83,663 | 5 | 46 s | 1 Polish |
| Tidewatch landing from round 4 (already good) | A screen that should not be torn down | 96,625 | 6 | 57 s | 1 Polish |

## What the reports said

- **Wayfare:** craft 1, hierarchy 1, reduction 1, flow 1, moment 0, point of view 1. It found the same problems the study's "after" fixed: nine required controls before any value is given, social sign-in placed last instead of first, a heading smaller than the banner, a headline that fits any product. It ranked "defer phone and country, drop confirm password", "social first, one primary action" and "a headline only Wayfare could say" as the high-impact items and recommended ambition 2, with ambition 1 as the cheaper option and ambition 3 judged unnecessary. It also found details a checker cannot: the "Skip" link contradicts "fill in all of the fields", the terms are plain text and not links, and the password rules sit three fields away from the password.
- **Hacker News:** it recognized the identity as the asset (differentiation 4, voice 5, reduction 5) and recommended ambition 1. Its list of what to fix was legibility (text of 10 to 11 px, grey on cream below the contrast ratio), tap targets, missing states and a weak first read. It said do not reinvent the layout, because cards and thumbnails would erase the product's character. It listed what the snapshot could not see.
- **Tidewatch:** craft 5, and it still found real issues in a page that passes the checker: the preview pill says "All systems operational" while one row shows an amber stretch, every "Log in" link points to the sign-up form, the same four claims repeat about five times, and the page has no proof (no customer, no sourced figure). It recommended ambition 1, said the structure is a well-made SaaS template, and advised against breaking it now.

## What worked

- The recommendations differed by target and each came with a reason and a cost. None defaulted to "redesign".
- The audits separated what the checker reports from what the agent saw, and said which findings were unverified.
- The second layer found problems in structure and content that no static check sees.

## What failed, and what was fixed

- **The snapshot saved the page but not its CSS and scripts.** The checker reported four false P0 "missing asset" findings for files that exist on the live site, and the audit could not read hover, focus or breakpoints. Fixed: `snapshot.mjs` now inlines the linked stylesheets, and `verify.mjs` skips the asset check for a page saved with a remote base URL.
- **The 390 px capture of the live site failed**, because the site forbids being shown in a frame. Fixed: the mobile view is now a 390 px frame of the saved page.
- **The text-size rule disagreed with itself.** The audit called text under 14 px a P0 while the checker called text under 12 px a P1. Fixed: under 12 px is P0 in both, and body text under 14 px or phone inputs under 16 px is P1.
- **Left as is:** the Wayfare agent raised some P1 findings to P0 by judgment. The rubric allows it when the finding breaks use, so it stays.

## Limits

Three runs, three targets, one model, one reviewer. The Hacker News snapshot and its screenshots are not committed, because they are a third party's page. The agents knew it was an audit-only test. Whether the audit leads to a better design is what the next stages measure.

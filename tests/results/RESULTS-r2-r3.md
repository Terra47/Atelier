# Rounds 2 and 3 results

Same method as round 1: one fresh agent (Sonnet) per cell, own folder, "with" runs follow `en/SKILL.md` (the version after the round 1 fixes) and treat the direction card as approved. Screenshots come from `scripts/shoot.mjs` (the 390px view is a 390px iframe, because headless browsers refuse narrow windows).

- Round 2: the Tidewatch app screen (sidebar, stats, SVG chart, incidents table, modal with validation, empty and loading states, two themes). `complex` is the plain brief. `refs` adds a brand (blue #1D4ED8, Inter, wordmark) and three inspirations (Linear, Vercel, Stripe).
- Round 3: `tests/fixtures/vibecoded-landing.html` (FlowAI). `redesign` asks for a professional redesign. `repair` asks to fix only what looks AI-generated.

| Run | Tokens | Tool calls | Time | verify (P0 / P1 / P2) |
| --- | ---: | ---: | ---: | --- |
| complex, without | 83,135 | 1 | 109 s | 0 / 42 / 0 |
| complex, with | 118,554 | 20 | 217 s | 0 / 0 / 0 |
| refs, without | 83,479 | 1 | 110 s | 0 / 50 / 0 |
| refs, with | 130,320 | 23 | 284 s | 0 / 0 / 0 |
| redesign, without | 67,503 | 2 | 21 s | 0 / 14 / 0 |
| redesign, with | 97,677 | 24 | 97 s | 0 / 0 / 0 |
| repair, without | 66,465 | 2 | 15 s | 0 / 0 / 0 |
| repair, with | 75,696 | 8 | 37 s | 0 / 0 / 0 |
| original fixture | | | | 4 / 35 / 2 |

Token cost of the skill across all six pairs (rounds 1 to 3): +49%, +30%, +43%, +56%, +45%, +14%. Mean about +40%. Time is 2 to 6 times longer.

## Visual review (desktop 1440, by eye)

- **redesign, without:** kept the slop. Same headline ("Supercharge ... AI-powered magic") with gradient text, "Unlock seamless", "Trusted by 10,000+", lorem ipsum, three buttons, a glowing primary button, the badge. It restyled the page and removed none of the problems the task was about.
- **redesign, with:** new headline and copy, a code-built "weekly team report" preview in the hero (labelled sample data), mono details, ruled feature columns, one primary and one secondary button. Clean.
- **repair, without:** passes the checker and removed most signs, but left the `<img>` pointing at a file that does not exist, so a broken-image icon and a large empty band sit in the hero. The checker cannot see this.
- **repair, with:** removed the missing image, left-aligned the hero, kept the brand violet, tidied the cards and copy. Smaller change, no broken image.
- **complex, without:** good layout. Stat cards use colored icon tiles and a red count badge, which is a common generated-UI tell.
- **complex, with:** restrained, teal accent, mono dates and URLs, a single accent figure. Chart shows the response line over daily uptime bars.
- **refs, without:** kept the brand blue and Inter. The chart draws tall bars behind the line and fights it for attention.
- **refs, with:** kept the brand blue and Inter, a main chart plus a ranked "Slowest monitors" list (a different form from the chart), keycap hints. The best result of the set. The agent noticed the brand blue fails contrast as text on the dark theme and used a lighter tint for text only.
- Mobile (390): reviewed only `refs, with`. Single column, no sideways scroll.

## Caveats

- One run per cell, one model, two products. Not a statistical result.
- The agents in "with" runs ran `verify.mjs` themselves, so the verify column favors them by construction. The visual review is mine, one reviewer, not blind.
- In both app screens from "with" runs, the sidebar background ends around 905px in a 1000px-tall capture. Probably a `100vh` artifact of the headless window, not checked further.
- Light themes, 768px and open modals were not captured in most runs.
- The TikTok before and after references could not be used (login wall).

## What to change next

- Cost is the weak point of the skill. The "with" runs spend most extra tokens on reading references and on fix loops. Ideas for stage 7 and 8: a compact one-page cheat sheet inside `SKILL.md` for small jobs, and framework notes loaded only when the stack needs them.
- Add a check for assets that do not exist (`src`, `url()`) to `verify.mjs`, since "repair, without" shipped a broken image the checker passed.
- Add colored icon tiles on stat cards to the audit list.

# Final round results and summary

Round 4 tested the skill after the stack and quick sheet changes. Same method as before: one fresh agent (Sonnet) per cell, "with" runs follow the skill (`en/SKILL.md`, or `pt-br/SKILL.md` for the Portuguese run) and treat the direction card as approved. The three framework projects were built with Vite after the run (`npm install` and `vite build`), and the screenshots come from the built app served locally.

| Run | Stack | Tokens | Tool calls | Time | verify (P0 / P1 / P2) |
| --- | --- | ---: | ---: | ---: | --- |
| react, without | Vite, React, Tailwind v4 | 66,980 | 5 | 19 s | 0 / 4 / 1 |
| react, with | same | 79,383 | 15 | 46 s | 0 / 0 / 0 |
| vue, with | Vite, Vue 3 | 78,465 | 12 | 48 s | 0 / 0 / 0 |
| svelte, with | Vite, Svelte 4 | 78,165 | 12 | 44 s | 0 / 0 / 0 |
| bootstrap, without | Bootstrap 5 CDN | 67,750 | 2 | 23 s | 0 / 12 / 2 |
| bootstrap, with | Bootstrap 5 CDN | 89,133 | 14 | 62 s | 0 / 0 / 0 |
| tidewatch, with | plain HTML, complete brief | 101,880 | 15 | 122 s | 0 / 0 / 0 |
| ptbr, with | plain HTML, brief in Portuguese, pt-br skill | 103,881 | 10 | 138 s | 0 / 0 / 0 |
| original React fixture | | | | | 0 / 37 / 1 |

All four framework projects built without errors.

## Cost over the whole test series

Extra tokens used by the skill against the same task without it:

| Pair | Round | Extra tokens |
| --- | --- | ---: |
| landing, simple brief | 1 | +49% |
| landing, complete brief | 1 | +30% |
| app screen | 2 | +43% |
| app screen with brand and references | 2 | +56% |
| redesign of the FlowAI page (plain HTML, before the size-the-work rule) | 3 | +45% |
| repair of the FlowAI page | 3 | +14% |
| redesign of the FlowAI page in React (after the rule) | 4 | +19% |
| Bootstrap redesign (after the rule) | 4 | +32% |

- Small jobs got cheaper after the "size the work" rule: the same FlowAI redesign went from +45% to +19% (97,677 to 79,383 tokens with the skill, plain HTML against React).
- Large jobs did not: the Tidewatch landing cost 93,436 tokens in round 1 and 101,880 now (+9%, one run each, within the noise of one run).
- Across all pairs the skill costs more than no skill. The range is +14% to +56%, mean about +35%. Time is 2 to 6 times longer.

## Visual review (desktop 1440, by eye)

- **react, without:** removed the gradients and rebuilt the cards, but kept the whole copy: "Supercharge your workflow with AI-powered magic!!", "Trusted by 10,000+ teams", lorem ipsum, a pulsing-style badge. Slop in the words stayed.
- **react, with:** warm neutral, one indigo accent, left-aligned hero, cards with real copy. Clean but plain. The headline breaks onto three lines with the word "work" alone on the last.
- **vue, with:** light, one blue accent, a code-drawn flow diagram in the hero. One connector curve in the diagram ends in empty space, a small visible flaw.
- **svelte, with:** dark, tinted neutral, one mint accent. Clean, plain.
- **bootstrap, without:** the most striking page of the pair: serif headline, tilted invoice preview, numbered cards, themed over Bootstrap. It also kept the exclamation mark and uppercase tracked eyebrow, added a sample invoice table with names and amounts that is not labeled as sample data, and fails the checker (12 P1).
- **bootstrap, with:** themed through Bootstrap's own variables with no `!important`, serif headline, ruled line, flat numbered cards. Clean and restrained, but visually the flatter of the two. The skill won on rule compliance and lost on visual impact here.
- **tidewatch, with:** same quality as round 1, with a code-built status page preview. No broken parts seen.
- **ptbr, with:** the page is fully in Brazilian Portuguese with correct accents, a phone and manager panel preview built in code and labeled as example data. The headline is long (five lines). The agent wrote the report in Portuguese too.

## Honest conclusions

1. **Where the skill clearly helps:** removing the slop in copy and markup that a plain "make it professional" prompt leaves in place (lorem ipsum, hype, invented claims, broken image links, div buttons, missing focus), and keeping the output on the project's own stack with tokens in one place. All "with" runs pass the checker; four of the five "without" runs checked in rounds 1 to 4 did not.
2. **Where it does not yet help enough:** cost, and visual ambition. Without the skill, Bootstrap produced a more eye-catching result than with it. The skill makes pages cleaner and more consistent, but it can make them plainer.
3. **Copy changes:** the agents with the skill rewrote headlines and feature text even when told to keep what the content says, because the copy rules call hype and unverifiable claims defects. They flagged every change. This is a design decision for the maintainers: ask before rewriting the headline, or flag only.
4. **Not proven:** Next.js, Nuxt, SvelteKit, shadcn/ui, MUI and the other stacks were not run. Only three Vite projects and Bootstrap were. The stack files for the rest are written from knowledge of the APIs and untested.

## Limits

One run per cell, one model, a handful of products. The agents with the skill ran the checker themselves. The reviewer is one person (not blind). No mobile review of round 4 beyond the agents' own captures. Light and dark themes were each seen in only one of the pages that define both.

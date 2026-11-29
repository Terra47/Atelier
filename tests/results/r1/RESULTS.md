# Round 1 results

Task: a Tidewatch landing page (uptime monitoring for small web agencies), one `index.html`.
Each cell is one run of a fresh agent (Sonnet) in its own folder. Prompts: `simple` is one sentence; `complete` is a brief with audience, sections, plans and prices. "With" runs were told to follow `en/SKILL.md`, treat the direction card as approved and run `verify.mjs`.

| Run | Tokens | Tool calls | Time | verify.mjs (P0 / P1 / P2) | Invented claims |
| --- | ---: | ---: | ---: | --- | --- |
| simple, without | 67,812 | 1 | 28 s | 0 / 17 / 0 | Testimonial with a name, "Trusted by", stats, three prices nobody gave |
| simple, with | 101,066 | 16 | 148 s | 0 / 0 / 0 | None. Left pricing and proof out, labelled sample data |
| complete, without | 72,040 | 1 | 49 s | 0 / 21 / 0 | None |
| complete, with | 93,436 | 13 | 108 s | 0 / 0 / 0 | None. Listed invented sample data in the report |

## Reading

- The skill made the output pass the checker and stopped fabricated social proof. The "with" agents ran `verify.mjs` themselves and fixed what it reported, so the verify column is partly circular. It shows the loop works, not that the design is better.
- The skill costs more: +49% tokens on the simple prompt and +30% on the complete one, and about three times the time. Most of it is reading the skill and its references.
- Both "without" runs used the same headline and a similar serif and teal look, the model's default for this product. The "with" runs diverged (tide-table world, mono details, asymmetric layouts).

## Defects found in the "with" outputs (visual review, desktop only)

- complete, with: the hero preview card is cut at the bottom edge with half a log line visible. The small report table in the features section floats alone with a lot of empty space around it. Headings at weight 400 read thin.
- simple, with: renders dark because of `prefers-color-scheme` in the test browser. The light theme was not reviewed.
- Mobile screenshots were taken but not reviewed yet.

## Defects found in the checker and the skill

- `verify.mjs`: `left: -9999px` on a skip link is flagged as off-scale spacing (false positive).
- The skill has no rule against clipped or orphaned preview blocks, and none about display weight.
- Cost: nothing tells the agent to load only the references it needs for a small request.

## Limits

One run per cell, one product, one model. Verified by the same checker the agents used. Not enough to claim a general result.

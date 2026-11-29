# Round 10: critique test

Question: does the critique step (`en/references/critique.md`, `scripts/probe.mjs`, the new checks of `verify.mjs`) find real defects, fix them, and stop when the page is good? Three runs by fresh agents (Claude Sonnet) on pages that were already built.

| Run | Page | Ambition | Rounds | Rubric before | Rubric after | Tokens | Tool calls | Time |
| --- | --- | --- | ---: | --- | --- | ---: | ---: | ---: |
| k1 | The round 5 Wayfare page built without the skill (headline on a dark wave) | 3 | 2 | 8 of 12 (craft 0) | 11 of 12 | 92,634 | 17 | 127 s |
| k2 | The round 8 Wayfare page built from the plan (passport stamp) | 3 | 0 | 11 of 12 | 11 of 12, untouched | 87,811 | 13 | 69 s |
| k3 | The round 3 repair built without the skill (broken image, dead band) | 1 | 1 | 3 of 6 (craft 0) | 6 of 6 | 85,434 | 14 | 70 s |

## What happened

- **k1:** the agent saw that the headline and the lede sat on the dark teal hills and were nearly unreadable, which is a craft 0. In round 1 it moved the headline onto the light sky, moved the sun and the hills to a strip below the text, darkened the orange of the italic word, and fixed what `verify.mjs` reported (an 11 px label, off-scale spacing, hard-coded colors, a glow shadow, a looping animation, a bar animating its width). In round 2 it re-spaced so the fine print was not clipped and added a reduced-motion rule. The checker went from P0 1 and P1 20 to a pass, and the page keeps its idea (a sunrise and a dotted route). I looked at the result: the headline is legible and the layout is complete.
- **k2:** the agent rated the page 11 of 12, found two minor defects (the stamp's ring text is cut at the edge and leaves a stray letter, and a flat band below the links that is not taller than the spacing), judged the gate met and stopped without changing anything. This is the behavior the skill asks for: do not polish a page that passes.
- **k3:** the agent replaced the missing hero image with a small drawing in code (three tool tiles feeding one accent node), fixed the heading order and tightened the spacing. `probe.mjs bands` found a flat band of 397 px before and none after. It did not invent a demo video: the "Watch demo" link now points to the drawing, and the report says a real asset is needed.

## What the probe did and did not do

- **bands:** found the dead band in k3 objectively (397 px before, none after).
- **palette:** reported the accent at 0.6 percent of the screen in k3 and the deliberate full-bleed teal in k2.
- **contrast:** the first version failed good text, because the soft edges of letters counted as background (it gave 1.5 to 2.9 to 1 on white text over flat teal that is really 5.5 to 1). The agents correctly distrusted it and used the median. The probe was fixed after the runs: soft letter edges are now ignored, and a new test covers it. After the fix, white text on the teal of k2 reads 5.47 to 1 at the 5th percentile, and the real defect in k1's original (dark ink over the dark wave) still fails at 1.82 to 1. The runs themselves used the old version, and the k1 numbers above come from it.
- **Not found by the probe:** in k1 the agent found the unreadable headline by looking, as the critique file asks. The probe is a way to confirm and measure, and not a replacement for looking.

## Cost

A critique pass costs about 85,000 to 93,000 tokens in these runs, similar to a build. Most of it is rendering, looking and running the scripts. It is worth it on a page with defects (k1 and k3) and wasteful on a page that already passes (k2), where the skill's own rule of stopping on the first scoring kept the cost at one scoring and no edits.

## Limits

One run per page, one model, one reviewer. The rubric scores in the table are the agents' own, and I checked two of the three renders by eye. The agents were told to critique and fix, so they knew the page might be weak. The 768 px width and the interactive states were not rendered in any run.

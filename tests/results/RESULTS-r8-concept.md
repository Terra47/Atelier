# Round 8: concept and plan test

Question: does the concept and plan step (`en/references/concept.md`) produce real ideas, honest choices and a plan that a build can follow, across different kinds of work? Four runs by fresh agents (Claude Sonnet). Three stopped after the plan. One then built the approved plan.

| Case | Depth and ambition | What it tests | Tokens | Tool calls | Time |
| --- | --- | --- | ---: | ---: | ---: |
| Wayfare sign-up, plan | Studio, 3 | A weak screen, a reference move list, three concepts | 83,549 | 3 | 95 s |
| Brasa pizzeria site, plan | Standard, 2 | A new site with no assets, only known facts | 74,094 | 2 | 39 s |
| Tidewatch dashboard, plan | Standard, 2 | An existing dense app screen | 104,627 | 3 | 105 s |
| Wayfare, build of the chosen plan | Studio, 3 | Whether the plan leads to a better screen | 94,495 | 12 | 115 s |

## What the plans looked like

- **Wayfare:** three concepts that differ in the moment, the world and the line (a dawn over ridges, a dotted route over a contour map, a passport stamp). Scores were tied between two, and the agent broke the tie with the user's own instruction that the result must differ from the reference in imagery and headline. It marked every item on the old screen as needed now, can wait or can go, and said what asks for the deferred ones later. It flagged that replacing the terms checkbox with a sentence is a legal call, and that neutralized Google and Apple marks may need a brand check.
- **Brasa:** the idea came from the one thing only this restaurant has, the wood oven, drawn in code and used as a status lamp that is lit while the place is open. It rejected a generic timeline concept for failing the distinct test. It listed what it needed from the user and did not invent any of it: the phone and WhatsApp numbers, the address, the pizza names and prices.
- **Dashboard:** the headline of the screen became a sentence generated from the data ("Two client sites are down, one is slow."), with the incident rows directly under it. It rejected a grid of 64 site tiles because it would need data that does not exist, and a mere reorder of the stat cards as polish. It found that the card "1 unassigned" contradicts the table, where every open incident has an owner, and said it would drop the claim and asked the user to confirm.
- In all three the stack and methods were chosen with a reason (Hick for the number of choices, Fitts for tap targets, Gestalt for grouping, Nielsen for states) and each plan ended with a risk list and a fallback.

## The build from the approved Wayfare plan

The agent built `index.html` from `PLAN.md` and passed the checker (0 / 0 / 0). The screen has a passport stamp drawn in SVG as the one dominant moment, a headline on the flat teal field, a paper sheet overlapping it, three choices (Apple and Google as quiet outlines, email as the single filled button that opens two fields in place), the terms as one small line and two quiet links.

| Run | Instruction | Tokens | Form controls | Reviewer rubric (0 to 10) |
| --- | --- | ---: | ---: | ---: |
| a (round 5) | keep the structure | 85,351 | 9 | 3 |
| c (round 5) | no skill, may rethink | 71,307 | 2 | 7 |
| b (round 5) | skill, may rethink | 95,862 | 3 | 9 |
| this build | concept and plan, then build | 83,549 + 94,495 = 178,044 | 2 | 9 |

Reading by eye: the composition has the same structure as the reference study (a dominant image field, a sheet over it, three equal choices) but differs in imagery, color and headline, as the plan required. The stamp reads as ink and paper. It scores the same 9 as round 5 b by the rubric, but I judge it the stronger of the two on the dominant moment and the finish. A defect: the circular text of the stamp is cut by the screen edge and leaves stray letters at the cut.

## Cost, said plainly

The concept and plan step plus the build used 178,044 tokens, 86 percent more than the round 5 run b (95,862) for the same rubric score and a better-looking result. Studio depth is expensive. It is worth it when the screen matters and not for a small job, which is why the skill asks before choosing it.

## What was changed because of these runs

- The plan template gained a line 15, "Needed from you", for facts, files and decisions that are not in hand, because the Brasa and Wayfare plans produced that list without being asked.
- The verification step now says to pass short heights to `shoot.mjs` for single-screen pages, because the default tall capture turned a 100dvh page into a huge empty one.

## Limits

One run per case, one model, one reviewer, and the reviewer's rubric is not blind. The user was absent in every run, so the choice between concepts was made by the agent. The Brasa and dashboard plans were not built. The Wayfare reference images are not in this repository.

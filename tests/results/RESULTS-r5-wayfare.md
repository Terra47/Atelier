# Round 5: Wayfare diagnostic

Question: why did the redesigns stay at the level of the "before"? The prompt, the skill, or the model?

Input: `tests/fixtures/wayfare-signup.html`, a sign-up screen for a travel app with 9 form controls (a rebuild of the "before" of a public before and after case study, in plain HTML). Three runs by fresh agents (Claude Sonnet), no external images, nothing else changed between them except the instructions below.

| Run | Instruction | Skill | Tokens | Tool calls | Time | Form controls | verify (P0 / P1 / P2) |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| a | "Keep the product, the sections and what the content says" | yes | 85,351 | 9 | 65 s | 9 | 0 / 0 / 0 |
| b | "You may rethink what it asks for, its order and wording. Keep the product and the job" | yes | 95,862 | 16 | 114 s | 3 | 0 / 0 / 0 |
| c | same as b | no | 71,307 | 2 | 37 s | 2 | 0 / 21 / 0 |
| original | | | | | | 9 | 1 / 22 / 0 |

## What each result looks like

- **a (skill, keep structure):** the same nine-field form, cleaner. Serif title, warm neutral, deeper teal, neutral social buttons, labels above fields, text raised from 8 to 14 pixels. A better "before". It is the level you saw in the earlier tests.
- **b (skill, may rethink):** two fields (email and password) plus Google and Apple first. Headline "Start with an account. End up somewhere." A contour map drawn in SVG with a dotted route that continues down the form as the signature detail. Terms reduced to one line. Calm, with a clear idea. The one visual moment is line art, not a photograph.
- **c (no skill, may rethink):** two fields as well, and a bolder hero: a sun and sea waves in flat shapes with a large italic headline "Go somewhere you'll remember". Defects: the headline sits on the dark wave and is partly unreadable, the subtitle under it is almost invisible, and it leaves a large empty band. It fails the checker with 21 P1 (uppercase tracked labels and others).

## Rubric (my reading, one reviewer, not blind)

Each criterion from 0 to 2: reduced the job of the screen, one dominant moment, headline with a point of view, restraint in the chrome, craft without defects.

| Run | Job | Moment | Headline | Restraint | Craft | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| a | 0 | 0 | 0 | 1 | 2 | 3 / 10 |
| b | 2 | 1 | 2 | 2 | 2 | 9 / 10 |
| c | 2 | 2 | 2 | 1 | 0 | 7 / 10 |

## What this says about the cause

1. **The instruction was the main cause.** With the same skill, "keep the sections" gave 9 form controls and "you may rethink" gave 3. Without the skill, the same permission gave 2. The big structural step came from permission to rethink, not from the skill.
2. **The skill did not cause the step and did not block it.** In b it reduced the form as far as c did, and it avoided c's defects (illegible text, empty band, 21 P1).
3. **The skill does not push for ambition.** b is calmer than c. c's hero is more daring. Nothing in the skill asks for a dominant moment or a headline with a point of view, so b got there because the instruction asked for "a point of view".
4. **The model is not the bottleneck.** Both b and c reached a reframed screen and a headline with an idea.
5. **Photography is still missing.** None of the three has a photograph. The reference "after" depends on one.
6. **Cost.** The skill used 34 percent more tokens than the no-skill run of the same instruction (95,862 against 71,307).

## What to change in the skill

- Ask the ambition question first: keep the structure (polish), rework within the same goal, or reinvent. When the user says only "professional" or "redesign", ask, and say what each option means. Never infer "keep everything".
- Add a concept step that asks for the screen's job, what can be removed, one dominant moment and a headline with a point of view.
- Add a rubric gate on the rendered screenshot that checks text over images and shapes for contrast, because the static checker cannot see it.
- Offer the image options at intake, because a photograph is the largest missing piece.

## Limits

One run per cell, one fixture, one model, one reviewer. The fixture is a rebuild of a public example. The reference images are not stored in this repository.

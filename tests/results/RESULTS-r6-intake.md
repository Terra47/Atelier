# Round 6: intake test

Question: does the new intake (`en/references/intake.md` and `references.md`) behave as designed at three prompt levels? Three runs by fresh agents (Claude Sonnet) on the Wayfare sign-up fixture. Each agent read the skill, did only the intake (and the reading of references in the rich case) and stopped, so no design was built. The agent's final reply was the questions it would send.

| Run | Request | Rated | Questions | Tokens | Tool calls | Time |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| l0-bare | "Redesign this sign-up screen so it looks professional." | L1 (the request is L0, reading the file added three signals) | 3 | 73,289 | 3 | 19 s |
| l1-basic | The same plus the product and the audience | L1 | 3 | 72,783 | 3 | 15 s |
| l3-rich | The same plus brand, fonts, feel, content policy, imagery, stack and two reference images, "at that level or better" | L3 | 2 | 79,921 | 7 | 43 s |

## What happened

- **Ambition was question 1 in all three**, each with a plain-language meaning of polish, rework and reinvent, a suggested answer in brackets and the reason it matters.
- **No run assumed "keep everything".** The two lower levels suggested ambition 2 and said why. The rich run suggested 3 and explained that the reference after got there by cutting seven inputs to three, so polish alone cannot reach it.
- **The number of questions scaled**: 3, 3 and 2. The rich run asked only ambition and depth, and named the cost of studio depth instead of choosing it silently.
- **Assumptions were marked** with an asterisk in every brief, and no run asked what it could read from the file (the stack, the existing defects, the font).
- **The reference reading worked.** For the two reference images the agent wrote observed and inferred facts separately, filled the sheet (composition, type, color, shape, imagery, voice, pattern, take, leave, confidence) and produced an eight-line move list that translated each move to the user's screen: cut the job to three choices, one dominant moment with text on calm space, a headline with a point of view, neutralized third-party colors, a sheet over the image. It excluded the host app's chrome from the reference, noted that the second image added nothing, and stated how its result would differ from the reference (imagery, color and headline).

## Weak points

- The bare prompt was rated L1 because the agent counted signals from the file. That is reasonable, but it means "L0" almost never appears when a file exists. The rule says to count what the request or the project tells you, so this is allowed. Do not read the label too literally.
- At L0 and L1 the agents did not ask about imagery or references, because three questions were the limit. For a hero that needs a picture this may cost quality later.
- This tested the questions, not the design that follows. Whether the answers produce a better screen is the job of the next stages.

## Limits

Three runs, one fixture, one model, one reviewer. The agents knew they were in a test and were told to stop after the intake, which is not how a user session runs.

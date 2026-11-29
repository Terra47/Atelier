# Round 11: benchmark of the v0.2 skill

Question: how much does the full v0.2 skill (intake, audit, concept, playbooks, build, critique) improve a page, at three levels of prompt richness, in three different domains, and what does it cost?

Twelve runs by fresh agents (Claude Sonnet), each building one page in one file.

- **Domains:** a landing page (Parcel, package tracking for small shops), a product page (Verde, small-batch olive oil), a mobile app screen (Lap, a swim lap counter). All three are new products, not used in earlier rounds.
- **Prompt levels:** simple (one sentence), medium (audience, tone, sections, key facts), complete (brand colors and fonts, facts to use and nothing else, voice, imagery rule, stack and named references).
- **Conditions:** every level with the skill (9 runs), and the complete prompt without the skill (3 runs).
- **How the skill runs answered its intake:** simple was "go ahead, use your defaults" (ambition 2). Medium was ambition 2 and standard depth. Complete was ambition 3 and studio depth. The user was absent, so the agents treated plan and direction as approved.

## Cost and checker

| Domain | Level | Skill | Tokens | Tool calls | Time | verify (P0 / P1 / P2) |
| --- | --- | --- | ---: | ---: | ---: | --- |
| Parcel | simple | yes | 95,334 | 13 | 118 s | 0 / 0 / 0 |
| Parcel | medium | yes | 100,281 | 16 | 129 s | 0 / 0 / 0 |
| Parcel | complete | yes | 116,502 | 12 | 175 s | 0 / 0 / 0 |
| Parcel | complete | no | 75,210 | 1 | 68 s | 0 / 31 / 0 |
| Verde | simple | yes | 92,444 | 13 | 111 s | 0 / 0 / 0 |
| Verde | medium | yes | 95,315 | 12 | 123 s | 0 / 0 / 0 |
| Verde | complete | yes | 113,548 | 21 | 143 s | 0 / 0 / 0 |
| Verde | complete | no | 69,959 | 1 | 38 s | 0 / 9 / 0 |
| Lap | simple | yes | 90,885 | 15 | 118 s | 0 / 0 / 0 |
| Lap | medium | yes | 108,317 | 14 | 170 s | 0 / 0 / 0 |
| Lap | complete | yes | 159,371 | 56 | 472 s | 0 / 0 / 0 |
| Lap | complete | no | 69,739 | 1 | 38 s | 1 / 20 / 1 |

Mean tokens by condition: simple with skill 92,888; medium with skill 101,304; complete with skill 129,807; complete without skill 71,636. On the complete prompt the skill used 81 percent more tokens and took 2 to 12 times longer. The Lap run with the skill used 56 tool calls because the agent drove the app in a browser and walked through several states.

All nine skill pages pass the checker. All three pages without the skill fail it, with 9 to 31 P1 findings, and the Lap page also has a P0.

## Quality, scored blind

I scored the first screens of all twelve pages on the six-criterion rubric of `critique.md` (job, reduction, moment, voice, restraint, craft; 0 to 2 each, 12 in total) before opening the key that says which page is which. The scores and my guesses are in `r11-blind/scores-blind.json`, the key in `r11-blind/key.json`.

| Domain | Simple, skill | Medium, skill | Complete, skill | Complete, no skill |
| --- | ---: | ---: | ---: | ---: |
| Parcel | 9 | 11 | 11 | 11 |
| Verde | 8 | 10 | 11 | 10 |
| Lap | 10 | 9 | 11 | 10 |
| **Mean** | **9.0** | **10.0** | **11.0** | **10.3** |

## What the numbers say

1. **The richer the prompt, the better the result.** With the skill, the mean goes 9.0, 10.0, 11.0 from simple to medium to complete. This is what you would hope: a bare prompt gets a good, careful page, and a rich one gets a distinctive page.
2. **A rich prompt carries most of the quality.** Without the skill the complete prompt scored 10.3. The skill adds about 0.7 points on average, and in Parcel it added none. This is a small gain by this rubric.
3. **The skill's clearest effects are not in the rubric.** All its pages pass the checker and none of the three baseline pages does. The baseline pages used uppercase tracked labels, very thin display type and ordinary off-scale spacing, and the Lap baseline also left disabled buttons at low contrast. The pages built with the skill kept sample data labeled, and the simple Verde page left visible "TBC" markers instead of inventing a price, an acidity or a harvest.
4. **The skill has a cost floor.** A one-sentence prompt cost about 93,000 tokens with the skill, which is more than the whole complete-prompt baseline (about 72,000 tokens).
5. **The simple prompt had a different failure.** On Verde the page with the skill was honest but nearly empty: a price marked "TBC", sizes marked "TBC", and a generic drawing. That is the right behavior when no facts are given, and it is also why a bare prompt cannot reach the top.

## Limits

- One run per cell, one model. Three domains.
- One reviewer. I could tell which condition each page was from its style, and my guesses before the reveal were right for all twelve, so the scoring was not truly blind. Read the differences of half a point as noise.
- I looked at the first screens only (the top 1800 px of the pages, the first screen of the app). The lower sections and the interactive states were not scored.
- The agents with the skill scored themselves on the same rubric and reported 9 to 11 of 12. Their scores are in their reports, and mine differ by up to one point.
- The baseline got one attempt without any critique pass, while the skill runs critiqued their own pages. The skill costs more because it adds that work.
- The prompts for the complete level named references (Linear, Stripe, Basecamp, Aesop, Kinfolk, Apple Fitness, Strava). Neither condition could look at them, so they acted as descriptions of principles.

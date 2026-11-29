---
name: atelier
description: Designs and builds professional-grade front-ends. Use it to create a UI from scratch with a real design system, to redesign an existing screen, or to repair vibecoded UI (default gradients, emoji icons, uneven spacing, template copy, missing states). Works with plain HTML and CSS and with any component framework.
license: CC-BY-NC-4.0
---

# Atelier

Atelier makes an AI build front-ends the way a design studio does: it decides the design first, writes the decision down as tokens, builds only from those tokens, and proves the result with a check instead of a feeling. The goal is a screen that looks designed for one product and has none of the usual signs of generated UI.

## Pick the mode

| Mode | When | Result |
| --- | --- | --- |
| **Create** | There is no UI yet | A new design system and the screens built on it |
| **Redesign** | A UI exists and the user wants a new look | A new visual system. How far it goes is the ambition level below |
| **Repair** | A UI exists and mostly works, but looks generated | Only the defects found in the audit are fixed |

If the mode is unclear, ask one question. If an existing UI is already good, say so and stop. Changing a good screen is a defect.

## Ambition and intake

How far to go decides the result more than anything else. Read `references/intake.md` first. It rates the prompt from L0 (bare) to L3 (rich), asks the ambition question before any other, and ends in a brief the user confirms.

| Ambition | Keeps | Changes |
| --- | --- | --- |
| **1 Polish** | Structure, content, flow | Visual system, defects, states |
| **2 Rework** | The goal, the facts, brand anchors | Composition, hierarchy, wording, what is removed |
| **3 Reinvent** | The product and the job | Everything else |

Never assume ambition 1 when the user asks for "professional", "like this reference" or "as good as the after". Ask. If the user says to go ahead, use the defaults in the intake file and mark them as assumptions. References the user gives go through `references/references.md`.

## Size the work

Match the effort to the request. Reading everything for a small job wastes the user's money.

| Request | Read | Skip |
| --- | --- | --- |
| Small: one screen, one component, a few defects | This file and `foundations.md`. Add `audit.md` for Redesign and Repair. | The other references, unless a step needs one. Keep the direction card to five lines and keep it in the report instead of a separate file. |
| Large: several pages, a new product, a full system | The full workflow below | Nothing |

Keep the output lean: the smallest markup and CSS that carry the design. No unused tokens, components or sections.

**Quick sheet for small jobs** (enough to start without opening other files):

- Direction in five lines: product, three concrete adjectives, neutral tint, one accent, one signature detail.
- Spacing 4, 8, 12, 16, 24, 32, 48, 64, 96. Radius 4, 8, 12, 16. Type 12, 14, 16, 18, 22, 28, 36, 48, 64 with weights 400 and 500. One easing curve.
- A tinted neutral ramp, three text roles, one accent, borders at about 10 percent of the text color, text at 4.5 to 1 or better.
- One primary action per view. Every control has hover, focus-visible, active and disabled. Every data view has empty, loading and error.
- Never: hue-to-hue gradients, gradient text, glows, emoji icons, hype copy, invented claims, `transition: all`, looping motion, uppercase tracked labels, missing `alt`, links to files that do not exist.
- Finish with `verify.mjs`, then look at the page at 1440 and 390 wide.

## Workflow

1. **Understand and intake.** Rate the prompt, settle the ambition and depth, and write the brief (`references/intake.md`). Say in one sentence what the user wants. Look at the screen or the code before judging it. Render it if you can. Detect the stack with `references/stacks/detect.md` and read only the stack files it points to.
2. **Audit** (any UI that exists, and a live page after `scripts/snapshot.mjs`). Follow `references/audit.md`: run `verify.mjs` and `inspect.mjs`, look at the screenshots, score the three layers (defects, experience and structure, strategy and content), build the opportunity map and recommend an ambition level. Show the report and let the user choose the ambition. When the screen is already good, say so and stop.
3. **Concept and plan** (ambition 2 or 3, or Studio depth). Follow `references/concept.md`: think in the order job, minimum, moment, line, world, structure; write one concept at Standard depth or three different ones at Studio; choose with the criteria; pick the style family, the stack and the design methods; write the plan. Show the plan and wait for approval.
4. **Direction** (all modes). Fill the direction card from `references/direction.md`: product, audience, three concrete adjectives, four dials, palette, type, one signature detail. Show it to the user and wait for approval. Skip the wait only if the user said to just go ahead.
5. **System.** Write the tokens as one file of CSS custom properties (or the project's own token format). Values come from `references/foundations.md`, moved by the dials. No value used in the build may live outside this file.
6. **Build.** Work in this order and finish each layer across the whole screen before the next: structure and spacing, color, type, components, states, copy, visuals, motion. Use `references/components.md` and `references/layouts.md`.
7. **Verify.** Run `node scripts/verify.mjs <path>` and fix everything it reports. Then render with `node scripts/shoot.mjs <file>` (or any browser) at 1440, 768 and 390 pixels wide and look at each image. The checker cannot see these, so look for them by eye:
   - content cut off at an edge, or a half-visible line of text
   - a block sitting alone with empty space around it
   - an empty band taller than the section spacing
   - both themes, when the page defines two
   - headings that look thin, or text that looks crowded

   For a single-screen page that fills the viewport height, pass short heights, for example `--heights=900,844`, because the default tall capture stretches such a page into a huge empty one.

   Fix what you see. Measure text over images and shapes, empty bands and the palette with `scripts/probe.mjs`. Then judge the render against the quality bar in `references/critique.md` (the six-point rubric, the gate for the ambition level, up to two rounds of fixes at Studio depth). Finish with `references/accessibility.md` as the last gate.
8. **Report.** Give the direction card, what changed per layer, the verify result, and what you could not check.

Ask the user a question only when the answer changes the design. Group the questions in one message and offer a suggested answer for each.

## Which references to read

Read a file once, when its step starts. Do not read all of them up front.

| Step | File |
| --- | --- |
| Intake and brief | `references/intake.md` |
| References the user gave | `references/references.md` |
| Audit | `references/audit.md` |
| Concept and plan | `references/concept.md` |
| Direction | `references/direction.md` |
| System and build | `references/foundations.md` |
| Components and states | `references/components.md` |
| Page composition | `references/layouts.md` |
| Text | `references/copy.md` |
| Images and icons | `references/visuals.md`, and `references/imagery.md` for the source ladder, art briefs, drawing in code and text over images |
| The kind of thing being built | One file from `references/playbooks/`: `landing`, `app-dashboard`, `auth-onboarding`, `ecommerce`, `portfolio-editorial`, `docs-blog`, `mobile-app` or `local-business`. Read it at the concept step, and again at the checks |
| Stack and tooling | `references/stacks/detect.md`, then the matching stack file, then `stacks/tokens-formats.md` when writing tokens |
| Justifying a choice or finding a problem | `references/methods.md` |
| Critique and the quality bar | `references/critique.md` |
| Final gate | `references/accessibility.md` |

## Hard rules

- Decide before you draw. No code is written before the direction card is approved, unless the user waived it.
- Tokens only. Every color, size, space, radius, shadow and duration comes from the token file.
- Use the project's stack. Build in its framework, styling method and component library, theme the library instead of overriding it, and add no framework or dependency without asking.
- Keep what is real. Brand colors, logos, facts and the product's job always stay, and a brand color is an anchor, not a suggestion. Existing content, features, section order and flow stay at ambition 1. At ambition 2 the goal and the facts stay. At ambition 3 only the product and the job stay.
- One accent, used with intent. Richness goes into one or two moments that matter, never into the chrome.
- Every interactive element has all of its states: default, hover, focus-visible, active, disabled. Every data view has empty, loading and error states.
- Real content. No lorem ipsum, no `[X]`, no `123,456`. If the data is invented, make it plausible and say so in the report.
- Do not replace one trend with another. Removing purple gradients and adding glass or neon is the same defect.
- Do not invent features, claims or testimonials.
- Say what you did not verify. Never report a check you did not run.

## Report format

```
Mode: Create | Redesign | Repair      Level: L0 to L3      Ambition: 1 to 3      Depth: quick | standard | studio
Assumed: <every guess made without asking>
Direction: <the card, five lines>
Changed: <one line per layer>
Verify: <result of verify.mjs, viewport checks>
Critique: <rounds, the six scores, the gate, what remains weak>
Not checked: <honest list>
```

## With RoundTable

If the project uses RoundTable, the project's design anchor wins over any choice in this skill. Follow its question, plan, one-step, balance flow, and offer to record the approved tokens in memory only after the user agrees.

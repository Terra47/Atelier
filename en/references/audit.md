# Audit

An audit answers three questions: what is broken, what is weak, and how far the work should go. It has three layers, a score for each dimension, a map of opportunities and a recommended ambition level. Run it on any UI that exists, on a live page (after a snapshot), and on a competitor or reference when the user asks.

## How to run it

1. **Get the material.**
   - Code or a file: use it, and render it with `node scripts/shoot.mjs <file>`.
   - A live page: `node scripts/snapshot.mjs <https url> <folder>` saves the rendered page and two screenshots. Look at the live screenshot, compare it with the saved page, and say what the snapshot lost (script-drawn art, content behind a login, content that loads on scroll). Read a site only with the owner's consent.
   - Only a screenshot: describe what you see, mark every code-level finding as unverified, and say so.
2. **Measure.** `node scripts/verify.mjs <path>` lists the defects of layer 1. `node scripts/inspect.mjs <path>` counts inputs, actions, type sizes, colors, spacing values and states, and raises signals for layer 2.
3. **Look.** Open the screenshots at 1440 and 390 and write down what you see first, second and third.
4. **Score, map, recommend.** Use the sections below.

## Layer 1. Defects

List every defect with where it lives. Mark it P0 (breaks use or trust), P1 (clearly looks generated or inconsistent) or P2 (polish). Fix in that order.

## Color and surface

- P1: Hue-to-hue gradients on backgrounds, cards, buttons or active items, especially purple to blue or pink.
- P1: Gradient text in headings, numbers or logos.
- P1: Colored glows, colored shadows, neon borders, blurred blobs behind content.
- P1: Glass cards with a bright inner edge.
- P1: Five near-identical tints for text. Three roles are enough.
- P1: Everything is highlighted, so nothing leads.
- P2: Pure black or pure white surfaces with no tint when the product has a world.

## Type

- P1: Heading weight 800 or 900, or bold everywhere.
- P1: Body or heading weight 300 or lighter, or 400 headings that look thin against their size.
- P1: Uppercase labels with wide tracking used for ordinary labels.
- P1: Negative letter spacing on small text.
- P1: More than four sizes or three weights in one view.
- P2: Numbers in mixed formats, or without tabular figures in columns.
- P2: Italic used for emphasis.
- P0: Text below 12px, or line length over 80 characters.
- P1: Body text below 14px, or inputs below 16px on a phone layout (browsers zoom the page on focus).

## Spacing and layout

- P1: Values off the scale (13px, 7px, 31px) and one-off margins.
- P1: Rows of one list with different heights or gaps.
- P1: A group closer to its neighbors than to its own items.
- P1: Cards in one row with different padding.
- P1: Everything centered and stacked, headline, text, buttons, picture.
- P1: An app squeezed into a narrow centered column.
- P0: Horizontal scroll at 390px, overlapping elements, clipped text.
- P1: A preview or card cut off at an edge, showing half a line of text.
- P1: A block floating alone beside empty space, or an empty band taller than the section spacing.

## Icons and imagery

- P1: Emoji used as icons or bullets.
- P1: Mixed icon sets, sizes or stroke widths.
- P1: Glossy 3D blobs, orbs, floating cubes, circuit lines, robots, brains.
- P1: Text, fake logos or fake UI baked into an image.
- P2: Image edges that do not blend into the page.

## Components

- P0: Controls with no visible focus, or color as the only signal for state.
- P1: Missing hover, active, disabled, empty, loading or error states.
- P1: Every element a full pill.
- P1: Several primary buttons in one view.
- P1: Rainbow bars in one chart, glowing bars, equal charts side by side.
- P1: Stat cards padded with sparklines, icons, colored icon tiles or mini bars.
- P1: Pill badges such as `New`, `Beta` or `PRO` on everything.
- P2: A logo made of a gradient tile and a sparkle.

## Copy

- P1: Greeting headlines, exclamation marks, hype words (supercharge, seamless, unlock, magic, revolutionize).
- P1: A headline that fits any product.
- P1: Placeholder data, lorem ipsum, `[X]`, `123,456`.
- P1: Unverifiable claims (`Trusted by 10,000+ teams`, `10x faster`), five stars with no source.
- P2: Periods on short labels, `Search anything...` where `Search` works.

## Motion

- P1: Looping pulse, ping, shimmer, float or parallax on things that are not live.
- P1: `transition: all`, bounce or overshoot, hover scale on cards.
- P1: Animating width, height, top, left or large blurs.
- P2: Many different easings and durations.

## Code health

- P0: Images, fonts, scripts or styles that point to files that do not exist.
- P1: A component library left at its default theme, or overridden with `!important` instead of themed.
- P1: Colors, sizes or shadows hard-coded outside the token file.
- P1: `div` used for buttons and links, missing labels, missing `alt`.
- P1: Fixed pixel widths that break at other viewports.
- P2: Unused CSS, duplicated rules, `!important` used to win fights.

## Layer 2. Experience and structure

Layer 1 finds what is wrong. This layer finds what is heavier than it needs to be. Each question is answered from the screenshot first and from `inspect.mjs` second. Write the answer and the evidence.

| Dimension | Question | Evidence to use |
| --- | --- | --- |
| **Job clarity** | Can a stranger say in five seconds what this screen is for and what to do? | The first read in the screenshot, the h1, the number of actions |
| **Hierarchy** | Is there one first read, one second read and one third? Or does everything compete? | Size, weight and color steps, the number of distinct sizes, the number of accents |
| **Reduction** | Is everything on the screen needed now? What can be removed, merged or asked later? | Form controls, actions, links, sections, words |
| **Flow** | How many steps, inputs and decisions stand between the person and the goal? | Controls and steps counted, required marks, what is asked before value is given |
| **Feedback and states** | Does the UI say what is happening: hover, focus, loading, empty, error, success? | State counts from `inspect.mjs`, the states seen |
| **Adaptation** | Does it work on a phone, with a keyboard, with a larger font, in the dark? | The 390 screenshot, breakpoints, focus styles, theme rules |

Signals from `inspect.mjs` and what they usually mean:

| Signal | Usually means |
| --- | --- |
| More than 5 form controls | Reduction candidate. Ask which inputs can be deferred, inferred or removed |
| More than 3 actions in a view | Competing actions. Pick one primary |
| More than 7 font sizes, or 4 weights | A loose type scale |
| More than one chromatic hue | More than one accent, or third-party brand colors showing |
| Off-scale spacing above 20 percent | No spacing system |
| No hover or focus-visible styles | Missing states |
| An h1 of more than 12 or fewer than 2 words | A weak or missing headline |

A signal is a question, not a verdict. A dashboard with 12 controls may be right.

## Layer 3. Strategy and content

| Dimension | Question | Evidence to use |
| --- | --- | --- |
| **Point of view** | Does the headline say something only this product could say? Swap the product name for a competitor's: does it still fit? | The h1, the button words, the first paragraph |
| **Proof and trust** | Are the claims specific and sourced? Is anything invented? | Numbers, testimonials, logos, "trusted by" lines |
| **Moment** | Is there one thing people will remember: an image, an object, a number, a sentence? | The screenshot, the visuals |
| **Differentiation** | Does it look like the category's template? | The layout, the palette, the type against the usual ones |
| **Information architecture** | Do the sections follow the order of the person's questions? Does each one have one job? | The section list |
| **Voice** | Is the copy one voice, and the voice the product's? | Greetings, hype, punctuation, button wording |

## Scores

Give each dimension of layers 2 and 3 a score from 0 to 5 and cite the evidence. Give layer 1 a craft score from the P-count. Do not average them. Show the profile.

| Score | Meaning |
| --- | --- |
| 0 | Broken or absent |
| 1 | Weak, hurts the screen |
| 2 | Below what a competent studio would ship |
| 3 | Competent, unremarkable |
| 4 | Good, a few details to refine |
| 5 | Distinctive and well made |

Craft from layer 1: 5 means no P0 and no P1, 4 means no P0 and one or two P1, 3 means three to six P1, 2 means seven to fifteen P1, 1 means sixteen or more P1, and any P0 caps the score at 2.

## Opportunity map

List the findings that are worth acting on. For each give: what, which dimension, impact (high, medium, low), effort (small, medium, large) and the ambition level that needs it (1 polish, 2 rework, 3 reinvent).

| Quadrant | Impact and effort | Action |
| --- | --- | --- |
| **Do now** | High impact, small or medium effort | In the plan |
| **Plan** | High impact, large effort | In the plan if the ambition allows it, else listed as a suggestion |
| **Quick wins** | Low or medium impact, small effort | Do them with the rest |
| **Skip** | Low impact, medium or large effort | Not recommended |

## Recommend an ambition

Read the "Do now" and "Plan" items and take the highest ambition level any of them needs.

- Only layer 1 findings matter, and layers 2 and 3 score 4 or more: recommend **1 Polish**.
- A high-impact finding in hierarchy, reduction, point of view or moment, with the goal still right: recommend **2 Rework**.
- The job itself is wrong or buried, the flow asks for far more than it gives, or the screen is the category template with nothing of its own: recommend **3 Reinvent**.

State the recommendation with its reason and the cost, and let the user choose. Never decide the ambition for them.

## When the screen is already good

If there is no P0 or P1 and every dimension scores 4 or more, say so plainly, suggest at most three refinements with exact values, apply them only if the user agrees, and stop. Changing a good screen is a defect.

## Audit report

```
Target:       <file, url or screenshot>     Material: <code | live snapshot | screenshot only>
Craft:        <0 to 5>   P0 <n>  P1 <n>  P2 <n>
Experience:   job <n>  hierarchy <n>  reduction <n>  flow <n>  states <n>  adaptation <n>
Strategy:     point of view <n>  proof <n>  moment <n>  differentiation <n>  structure <n>  voice <n>
First read:   <what the eye sees first, second, third>
Findings:     <grouped by layer, each with its place and evidence>
Opportunities: <the map: what, dimension, impact, effort, ambition needed>
Recommend:    ambition <1 | 2 | 3>, because <reason>. Cost: <depth and what it adds>
Not checked:  <honest list>
```

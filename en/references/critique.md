# Critique

A page can pass every check and still be plain. After the build passes `verify.mjs`, judge the render against the bar, fix what is weak, and say honestly where it ended up.

## When

| Depth | Critique |
| --- | --- |
| Quick | One look at the render and the checker. No scoring |
| Standard | One scored pass and one round of fixes |
| Studio, or ambition 2 or 3 | Up to two rounds: score, fix, score again |

## 1. Look before you read

Render with `node scripts/shoot.mjs <file>` at 1440, 768 and 390, plus the states that change the picture (an open menu, the email path, an error). Look at the images for five seconds before you read any code. Write down what you saw first, second and third.

## 2. The tests

| Test | Do this | It finds |
| --- | --- | --- |
| **Blink** | Look for five seconds, then say what the page is for and what to do | A weak first read |
| **Squint** | Blur your eyes, or view the screenshot small. Is there one dominant shape? | No hierarchy, no moment |
| **Grayscale** | Imagine it without color. Does it still work? | State or meaning carried by color alone |
| **Swap** | Put a competitor's name in the headline | A line with no point of view |
| **Remove** | Remove one element at a time. Is anything lost? | Decoration and filler |
| **Thumb** | On the 390 view, can the main action be reached with one thumb? | Actions out of reach |
| **Zoom** | Text at 200 percent. Is anything clipped or overlapping? | Fixed sizes that break |

## 3. Measure what the eye cannot

`scripts/probe.mjs` reads a screenshot. The mobile captures are 500 wide with a grey band on the right, so add `--crop=0,0,390,<height>`.

```
node scripts/probe.mjs contrast <png> <x,y,w,h> <textColor>   text over an image or a shape
node scripts/probe.mjs bands <png> [minHeight]                 empty bands of one flat color
node scripts/probe.mjs palette <png> [count]                   dominant colors and chromatic area
```

- **Contrast:** use it on every headline or label that sits on an image, a gradient or a drawn shape, at the smallest and the busiest spot. The 5th percentile needs 4.5 to 1 for body text and 3 to 1 for large text. Pass the region where the text sits and its color. Letters themselves are ignored.
- **Bands:** a flat band taller than the section spacing is a dead band. Ignore the band that ends at the bottom of the capture when the page is shorter than the window.
- **Palette:** if the chromatic area is large outside a deliberate full-bleed moment, look again. The accent should cover a few percent of the screen.

## 4. The rubric

Score each criterion 0, 1 or 2 and write the evidence next to it.

| Criterion | 0 | 1 | 2 |
| --- | --- | --- | --- |
| **Job** | Unclear what the screen is for | Clear after reading | Clear in five seconds, the action is obvious |
| **Reduction** | Everything from the old screen is still there | Some removed | Every element earns its place, and what was deferred has a later place |
| **Moment** | None | There, but it shares attention | One dominant, memorable thing that belongs to this product |
| **Voice** | Generic, passes the swap test | Specific words, no point of view | A point of view, in one voice |
| **Restraint** | Many accents, effects or colors | Mostly quiet, with exceptions | One accent, quiet chrome, richness only in the moment |
| **Craft** | Visible defects: clipped, illegible, misaligned, dead band | Minor ones | Clean at every width, states present, contrast measured |

## 5. The gate

| Ambition | Score | Pass |
| --- | --- | --- |
| 1 Polish | Job, Restraint and Craft (6 points) | 5 or more and no 0 |
| 2 Rework or 3 Reinvent | All six (12 points) | 10 or more and no 0 |

If the gate is met, stop. Do not polish a page that passes.

## 6. Fix, then score again

1. List the findings with their evidence, in the order of their effect on the score.
2. Fix the top ones. Each fix names the criterion it raises.
3. Re-render, re-run `verify.mjs` and the probe, and score again.
4. Stop when the gate is met or the rounds are spent.

Traps:
- **Do not decorate to raise Moment or Voice.** Adding effects lowers Restraint. If Moment or Voice is 0 at ambition 2 or 3 after the first round, the concept is weak. Go back to the concept step and say so, instead of polishing.
- **Do not raise Craft by removing the idea.** Fixing a defect must not flatten the design.
- **Do not hide a failure.** If a criterion stays low, report it.

## 7. Report

```
Critique:   rounds <n>   Gate: <met | not met>
Scores:     job <n>  reduction <n>  moment <n>  voice <n>  restraint <n>  craft <n>   (total <n> of <6 or 12>)
Evidence:   <one line per criterion>
Measured:   <probe results: contrast, bands, palette>
Fixed:      <what changed in each round>
Remaining:  <what is still weak and why>
Not seen:   <states, widths or themes not rendered>
```

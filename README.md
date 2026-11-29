# Atelier

English · [Português](README.pt-BR.md) · [Español](README.es.md)

Atelier is an agent skill that teaches an AI assistant to build front-ends the way a design studio does: decide the design first, write the decision down as tokens, build only from those tokens, and prove the result with a check. It works for a new UI from scratch, for a redesign, and for repairing UI that looks generated.

It is plain markdown plus two small Node scripts. You can read every rule the AI follows and change any of them.

**On this page:** [Why](#why) · [Before and after](#before-and-after) · [How it works](#how-it-works) · [Install](#install) · [Use](#use) · [What is inside](#what-is-inside) · [Results](#results) · [Limits](#limits) · [Languages](#languages) · [Works with RoundTable](#works-with-roundtable) · [Contributing](#contributing) · [License](#license)

## Why

Ask an AI for a landing page and you get the same page: a purple gradient, glow, emoji for icons, "Supercharge your workflow", lorem ipsum, three equal buttons, spacing that is whatever the model typed that day. The model can do better, but nothing in the request tells it to decide before it draws, so it fills the gaps with defaults.

Atelier fills those gaps with a process:

- **Decide before drawing.** A short direction card (product, three concrete adjectives, four dials, palette, type, one signature detail) that you approve.
- **Tokens first.** Spacing, color, type, radius, shadow and motion live in one place, and the build reads only from it.
- **Every state.** Hover, focus, active and disabled on controls. Empty, loading and error on data views.
- **A check, not a feeling.** `verify.mjs` flags the signs of generated UI, and the agent looks at a rendered screenshot for what a script cannot see.
- **Your stack, not ours.** Detects Tailwind, React, Vue, Svelte, Astro, Angular, component libraries, server-rendered templates and plain CSS, and builds in what the project already uses.

## Before and after

The same generated landing page (left), redesigned from the prompt "make it professional" without Atelier (middle) and with it (right).

| Before | Without Atelier | With Atelier |
| --- | --- | --- |
| <img src="docs/images/flowai-before-desktop.png" alt="A landing page with gradient text, glowing buttons, emoji and hype copy"> | <img src="docs/images/flowai-without-desktop.png" alt="The same page restyled but still with the hype headline, gradient text and lorem ipsum"> | <img src="docs/images/flowai-with-desktop.png" alt="A redesigned page with a new headline, flat surfaces and a product preview built in code"> |

Without Atelier the agent restyled the page and left the problems the task was about: the hype headline, the gradient text, "Trusted by 10,000+ teams" and lorem ipsum. With it, the copy was rewritten, the broken image was replaced by a preview drawn in code, and nothing was invented without a label. This is one run on one page. See [Results](#results) for all of them and for the cost.

## How it works

Three modes, one flow.

| Mode | When | Result |
| --- | --- | --- |
| **Create** | There is no UI yet | A new design system and the screens built on it |
| **Redesign** | A UI exists and the user wants a new look | Same content and flow, new visual system |
| **Repair** | A UI exists but looks generated | Only the defects found in the audit are fixed |

1. **Understand** the request and look at the screen or the code. Detect the stack.
2. **Audit** (Redesign and Repair): list every defect with its place, rated P0, P1 or P2.
3. **Direction:** fill the direction card and wait for your approval.
4. **System:** write the tokens in the format the stack already uses.
5. **Build** layer by layer: structure and spacing, color, type, components, states, copy, visuals, motion.
6. **Verify:** run `verify.mjs`, render at 1440, 768 and 390 pixels, look at the images, run the accessibility gate.
7. **Report:** the direction, what changed, the check result and what was not checked.

Small jobs read less. A quick sheet in `SKILL.md` covers a single screen or a few defects, and the references are read only when a step needs them.

## Install

You need Node 18 or newer for the checker. The installer uses no network and never overwrites an existing install unless you pass the force flag.

**Windows (PowerShell)**

```powershell
git clone https://github.com/Terra47/Atelier.git
cd Atelier
.\install.ps1 -Target C:\projects\my-app -Lang en
```

**macOS, Linux, Git Bash**

```bash
git clone https://github.com/Terra47/Atelier.git
cd Atelier
./install.sh --target ~/projects/my-app --lang en
```

Options: language `en`, `pt-br` or `es`. Scope `project` (default) or `user`. Tool `claude` (default, writes `.claude/skills/atelier`), `agents` (writes `.agents/skills/atelier`, read by Codex and other agents that use that folder) or `all`. Add a dry-run flag to see what would happen.

**By hand:** copy `en/SKILL.md` and `en/references/` plus the `scripts/` folder into a folder named `atelier` inside your tool's skills folder. For a chat tool with no skills folder, paste `SKILL.md` into the conversation and attach the references you need.

Claude Code is the tool used in the tests. Other agents are expected to work because the skill is plain markdown in the Agent Skills layout, but they were not tested.

## Use

Ask in your own words, or name the skill.

```
Build a landing page for my uptime monitor. Use atelier.
Redesign this dashboard so it stops looking generated.
Fix what looks AI-made in this React component, keep the rest.
```

The agent shows an audit and a direction card before it edits, so you can steer early. If the screen is already good, it says so and stops.

## What is inside

```
en/ pt-br/ es/
  SKILL.md                      the workflow, quick sheet and hard rules
  references/
    audit.md  direction.md  foundations.md  components.md  layouts.md
    copy.md  accessibility.md  visuals.md  methods.md
    stacks/                     detect, tailwind, react-next, vue-nuxt, svelte-kit, astro, angular,
                                solid-qwik-lit, component-libraries, css-architecture,
                                server-rendered, tokens-formats
scripts/
  verify.mjs                    static checker, no dependencies
  shoot.mjs                     desktop and mobile screenshots with headless Edge or Chrome
tests/                          checker tests, fixtures, and every test run with its screenshots
docs/protocol.md                how the tests were run, so you can repeat them
```

`verify.mjs` reads HTML, CSS, JSX, TSX, Vue, Svelte and Astro files and runs 27 checks: hue-to-hue gradients, gradient text, colored glows, emoji icons, `transition: all`, looping motion, heavy and thin weights, uppercase tracked labels, off-scale spacing, tiny text, low-contrast tokens, removed focus, missing `alt`, `lang` and viewport, clickable `div`s, links to files that do not exist, hype words, placeholder data and unverifiable claims.

```bash
node scripts/verify.mjs path/to/file-or-folder      # exit code 1 on any P0 or P1
node scripts/verify.mjs path --json                 # machine-readable
node scripts/shoot.mjs index.html                   # index-desktop.png and index-mobile.png
npm test                                            # the checker's own tests
```

## Results

Twenty runs by fresh agents (Claude Sonnet) across four rounds, each task with and without the skill, saved in [`tests/results`](tests/results). Tasks: a landing page from a one-line prompt, from a full brief, an app screen with and without brand references, a redesign and a repair of a generated page, React with Tailwind, Vue, Svelte and Bootstrap projects, and a brief in Portuguese.

| What was measured | Result |
| --- | --- |
| Passed the checker with no P0 or P1 | With the skill: 12 of 12. Without it: 0 of 8. The agents with the skill ran the checker themselves, so this shows the loop works more than it shows better design. |
| Invented content | Without: one run invented a named testimonial, stats and three prices nobody gave, two runs kept "Trusted by 10,000+", hype headlines and lorem ipsum, and one added a sample invoice with names and amounts that is not labeled as sample. With: the agents wrote their invented sample data into the report and labeled it on the page. |
| Links to files that do not exist | Without: 2 runs left a missing image in the page. With: none. |
| Built in the project's stack | React, Vue and Svelte projects built without errors. Tailwind v4 tokens went into `@theme`, Bootstrap was themed with its own variables and no `!important`. |
| Cost | The skill used more tokens in every pair, from 14 percent to 56 percent more, about 35 percent on average. After the small-job rule, a one-screen redesign cost 19 percent more. Time was 2 to 6 times longer. |
| Visual quality | Cleaner and more consistent with the skill. Not always more striking: in one Bootstrap run the version without the skill was the more eye-catching. |

Details, the screenshots and the cost table are in [`tests/results/RESULTS-final.md`](tests/results/RESULTS-final.md).

## Limits

Read these before you trust the numbers.

- One run per cell, one model, a handful of products. This shows a direction, not a statistical result.
- The agents with the skill ran the checker themselves, so the checker column favors them by design. The visual review was by one person, not blind.
- Cost is the weak point. The skill is not cheaper than a plain prompt. It trades tokens for fewer defects.
- It can make a page cleaner and plainer. It does not guarantee a striking result.
- The skill rewrites copy it considers defective (hype, unverifiable claims, placeholders) and lists each change. It may change a headline you wanted kept, so read the report.
- The files for Next.js, Nuxt, SvelteKit, shadcn/ui, MUI, Chakra, Mantine, Ant Design, Angular and the server-rendered stacks were written from knowledge of those APIs and were not run on real projects. Version details may be out of date.
- The checker is static. It cannot see a clipped card, a floating block or an ugly composition, so the render-and-look step matters.
- Not tested: other AI tools than Claude Code, light and dark themes in every run, and real screen readers.

## Languages

The skill is complete in English, Brazilian Portuguese and Spanish. The folder names the language, the file names stay in English, and the agent answers in the language of your request. The English files are the source. If the translations differ, trust the English.

## Works with RoundTable

[RoundTable](https://github.com/Terra47/RoundTable) is a separate set of rules for working in an orderly way with an AI assistant. They are independent, and they fit together: if a project uses RoundTable, its design anchor (colors, identity, general feel) wins over any choice in this skill, and Atelier follows its ask, plan, one step, report flow.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. The most useful contribution is a test report: run a task with and without the skill and share the numbers, following [docs/protocol.md](docs/protocol.md).

## License

Created by Terra47. Open content under [CC BY-NC 4.0](LICENSE). You may use, copy and adapt it, as long as you credit Terra47 and do not use it commercially or sell the material or derivatives. The full text in the `LICENSE` file applies, and it covers the skill files and the scripts. Because the license restricts commercial use, it does not meet the OSI's technical definition of open source, which is why this README says open content.

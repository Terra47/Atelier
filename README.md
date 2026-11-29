# Atelier

English · [Português](README.pt-BR.md) · [Español](README.es.md)

Atelier is an agent skill that teaches an AI assistant to design and build front-ends the way a design studio does: ask the right questions, audit what exists, choose an idea before a style, write the design down as tokens, build only from those tokens, and judge the render against a quality bar. It works for a new UI, for a redesign, and for repairing UI that looks generated.

It is plain markdown plus five small Node scripts. You can read every rule the AI follows and change any of them.

**On this page:** [Why](#why) · [Before and after](#before-and-after) · [How it works](#how-it-works) · [Install](#install) · [Use](#use) · [What is inside](#what-is-inside) · [Results](#results) · [Limits](#limits) · [Languages](#languages) · [Works with RoundTable](#works-with-roundtable) · [Contributing](#contributing) · [License](#license)

## Why

Ask an AI for a landing page and you get the same page: a purple gradient, glow, emoji for icons, "Supercharge your workflow", lorem ipsum, three equal buttons, spacing that is whatever the model typed that day. And ask it to "make this professional" and it restyles the same structure and keeps the same problems.

Two causes showed up in the tests. The assistant fills every gap with defaults, and it keeps the structure of whatever it is given unless someone tells it how far it may go. Atelier fixes both:

- **It asks how far to go.** Polish what exists, rework the composition, or reinvent from the job. The same skill produced a nine-field sign-up form when told to keep the structure and a three-choice one when allowed to rethink it.
- **It audits before it edits,** on three layers: defects, experience and structure, strategy and content. It recommends an ambition level and says when a page is already good.
- **It decides before it draws.** Three different concepts, a choice with reasons, a style family, a stack, and a plan you approve.
- **Tokens first, every state, a check not a feeling.** One token file, hover, focus, empty, loading and error states, and scripts that measure the result.
- **Your stack, not ours.** It detects Tailwind, React, Vue, Svelte, Astro, Angular, component libraries, server-rendered templates and plain CSS, and builds in what the project already uses.
- **It judges its own render.** A six-point rubric, a gate by ambition level, and up to two rounds of fixes, with measurements from the screenshot.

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
| **Redesign** | A UI exists and the user wants a new look | A new visual system, as far as the chosen ambition allows |
| **Repair** | A UI exists but looks generated | Only the defects found in the audit are fixed |

Ambition decides what stays: **1 Polish** keeps structure, content and flow. **2 Rework** keeps the goal and the facts. **3 Reinvent** keeps only the product and the job.

1. **Intake.** Rate the prompt from L0 (bare) to L3 (rich), ask the ambition question first, ask a few more questions with a suggested answer each, and write a brief with every guess marked. References the user gives (images, links, before and after pairs) are read into a reference sheet and a list of moves, never copied.
2. **Audit** of any UI that exists, or of a live page after a snapshot: defects, experience and structure, strategy and content, scored per dimension, with an opportunity map and a recommended ambition.
3. **Concept and plan.** Think in the order job, minimum, moment, line, world, structure. One concept and its rejected alternative, or three different ones at Studio depth. Choose by criteria, pick a style family, the stack and the design methods, and write a 15-item plan, including what is needed from you. A playbook for the domain (landing, app, sign-up, store, portfolio, docs, mobile app, local business) supplies the anatomy, the patterns and the usual mistakes.
4. **Direction card, then tokens.** Character, dials, palette, type, one signature detail, written into one token file in the format the stack already uses.
5. **Build** layer by layer, with every state and the imagery policy (your material first, drawn in code when nothing else is in hand).
6. **Verify and critique.** The checker, the render at 1440, 768 and 390, measurements of contrast over images, empty bands and palette, the six-criterion rubric, and up to two rounds of fixes.
7. **Report** with the scores, what was assumed and what was not checked.

Depth scales the work: **Quick** for a small job, **Standard** by default, **Studio** for bold ambition, several pages or rich references. Studio costs the most, and the skill says so before choosing it.

## Install

You need Node 18 or newer for the scripts. The installer uses no network and never overwrites an existing install unless you pass the force flag.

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

Claude Code is the tool used in the tests. Other agents are expected to work because the skill is plain markdown in the Agent Skills layout, but they were not tested. The screenshot scripts need Microsoft Edge or Google Chrome installed.

## Use

Ask in your own words, or name the skill. The richer the request, the better the result: say who it is for, the feel you want, the brand colors and fonts, the facts to use, and what you like in other products.

```
Build a landing page for my uptime monitor. Use atelier.
Redesign this dashboard so it stops looking generated. I want it at studio level.
Audit https://example.com and tell me how far a redesign should go.
Fix what looks AI-made in this React component, keep the rest.
```

The agent shows its questions, the audit and the plan before it builds, so you can steer early. If the screen is already good, it says so and stops.

## What is inside

```
en/ pt-br/ es/
  SKILL.md                      workflow, ambition levels, quick sheet and hard rules
  references/
    intake.md  references.md  audit.md  concept.md  direction.md  critique.md
    foundations.md  components.md  layouts.md  copy.md  accessibility.md  methods.md
    visuals.md  imagery.md
    playbooks/                  landing, app-dashboard, auth-onboarding, ecommerce,
                                portfolio-editorial, docs-blog, mobile-app, local-business
    stacks/                     detect, tailwind, react-next, vue-nuxt, svelte-kit, astro, angular,
                                solid-qwik-lit, component-libraries, css-architecture,
                                server-rendered, tokens-formats
scripts/
  verify.mjs    static checker, 39 checks, no dependencies
  inspect.mjs   counts inputs, actions, type sizes, colors, spacing and states, and raises signals
  snapshot.mjs  saves a live page (with its CSS) and two screenshots
  shoot.mjs     desktop and mobile screenshots with headless Edge or Chrome
  probe.mjs     measures a screenshot: contrast over images, empty bands, palette
tests/          checker tests, fixtures, and every test run with its screenshots and results
docs/protocol.md  how the tests were run, so you can repeat them
```

```bash
node scripts/verify.mjs path/to/file-or-folder      # exit code 1 on any P0 or P1
node scripts/inspect.mjs path                       # structure and system signals
node scripts/snapshot.mjs https://example.com out   # needs the owner's consent
node scripts/shoot.mjs index.html                   # index-desktop.png and index-mobile.png
node scripts/probe.mjs contrast shot.png 24,120,340,80 "#ffffff"
npm test                                            # the scripts' own tests
```

## Results

Fifty-one test runs by fresh agents (Claude Sonnet) across eleven rounds, saved in [`tests/results`](tests/results), each with its numbers and screenshots. The tasks covered landing pages, app screens, sign-up, a redesign and a repair of a generated page, React with Tailwind, Vue, Svelte and Bootstrap projects, audits of a weak page, a live site and a good page, concept plans, a critique loop, and a benchmark of nine pages built with the skill and three without.

| What was measured | Result |
| --- | --- |
| Checker | Every page built with the skill passes `verify.mjs`. Of the pages built without it, none passed in the first four rounds (0 of 8), and none in the benchmark (0 of 3, with 9 to 31 P1 findings each) |
| Invented content | Without the skill one run invented a named testimonial, stats and three prices, and two kept "Trusted by 10,000+", hype and lorem ipsum. With it, missing facts became labeled placeholders, and sample data was labeled as sample |
| Ambition | The same skill produced a nine-field sign-up when told to keep the structure and a three-choice one when allowed to rethink it. The instruction mattered more than the skill |
| Prompt richness | With the skill, three products scored 9.0, 10.0 and 11.0 of 12 on average for a simple, a medium and a complete prompt |
| Skill against no skill | On the complete prompt the skill scored 11.0 against 10.3 of 12, a small gain, and used 81 percent more tokens (about 130,000 against 72,000) |
| Audit | On a weak sign-up, a live site and a good page it recommended ambition 2, 1 and 1, said not to reinvent the live site, and found real problems in the good page that the checker missed |
| Critique | On three built pages it fixed an unreadable headline and a broken image, and stopped on the page that already passed. A critique pass costs about 85,000 to 93,000 tokens |
| Concept and plan | A studio-depth plan and build cost 178,000 tokens, 86 percent more than the best run of an earlier round, for the same rubric score and a stronger picture |
| Playbooks | A playbook made the plan more complete and specific to the domain for about 10 percent more tokens, with the same central idea as the plan without it |
| Cost | Across the first eight pairs the skill used 14 to 56 percent more tokens, about 35 percent on average, and took 2 to 12 times longer |

Details are in [`tests/results/RESULTS-final.md`](tests/results/RESULTS-final.md) and one file per round next to it, including [the benchmark](tests/results/RESULTS-r11-benchmark.md).

## Limits

Read these before you trust the numbers.

- One run per cell, one model, a handful of products. This shows a direction, not a statistical result.
- The agents with the skill ran the checker and scored themselves on the rubric, so those columns favor them by design. My own scoring was one reviewer's, and in the benchmark I could tell the conditions apart from the style, so it was not truly blind. Treat half a point as noise.
- I looked at the first screens of the pages, not the lower sections or every state.
- **The skill is not cheaper than a plain prompt.** It trades tokens and time for reliability: fewer defects, no invented facts, a stated plan, a measured result. On a rich prompt its visual gain over no skill was small in the benchmark.
- It can make a page cleaner and plainer. It does not guarantee a striking result, and a bare prompt cannot reach the top, because the skill has to guess.
- Nothing in these tests had real photography. Imagery was drawn in code or left as labeled slots.
- The skill rewrites copy it considers defective (hype, unverifiable claims, placeholders) and lists each change. It may change a headline you wanted kept, so read the report.
- The files for Next.js, Nuxt, SvelteKit, shadcn/ui, MUI, Chakra, Mantine, Ant Design, Angular and the server-rendered stacks were written from knowledge of those APIs and were not run on real projects. Version details may be out of date.
- The checker and the probe are not a replacement for looking. The probe had a false failure on soft letter edges that was found in testing and fixed, and the 768 px width and interactive states were rarely rendered.
- Not tested: other AI tools than Claude Code, real devices, real screen readers.

## Languages

The skill is complete in English, Brazilian Portuguese and Spanish. The folder names the language, the file names stay in English, and the agent answers in the language of your request. The English files are the source. If the translations differ, trust the English.

## Works with RoundTable

[RoundTable](https://github.com/Terra47/RoundTable) is a separate set of rules for working in an orderly way with an AI assistant. They are independent, and they fit together: if a project uses RoundTable, its design anchor (colors, identity, general feel) wins over any choice in this skill, and Atelier follows its ask, plan, one step, report flow.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. The most useful contribution is a test report: run a task with and without the skill and share the numbers, following [docs/protocol.md](docs/protocol.md).

## License

Created by Terra47. Open content under [CC BY-NC 4.0](LICENSE). You may use, copy and adapt it, as long as you credit Terra47 and do not use it commercially or sell the material or derivatives. The full text in the `LICENSE` file applies, and it covers the skill files and the scripts. Because the license restricts commercial use, it does not meet the OSI's technical definition of open source, which is why this README says open content.

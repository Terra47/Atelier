# Atelier

English · [Português](README.pt-BR.md) · [Español](README.es.md)

**An agent skill that makes an AI design and build front-ends the way a design studio does.** It asks how far to go, audits what exists, chooses an idea before a style, writes the design down as tokens, builds from those tokens, and judges its own render against a quality bar. It works for a new UI, a redesign, and the repair of UI that looks generated.

Plain markdown plus five small Node scripts. You can read every rule the AI follows and change any of them.

[Install](#install) · [Write a prompt](#write-a-good-prompt) · [Examples](#examples) · [How it works](#how-it-works) · [What is inside](#what-is-inside) · [Results](#results) · [Limits](#limits) · [License](#license)

<table>
  <tr>
    <th width="33%">Generated page</th>
    <th width="33%">Redesigned without Atelier</th>
    <th width="33%">Redesigned with Atelier</th>
  </tr>
  <tr>
    <td><img src="docs/images/flowai-before-desktop.png" width="100%" alt="A landing page with gradient text, glowing buttons, emoji and hype copy"></td>
    <td><img src="docs/images/flowai-without-desktop.png" width="100%" alt="The same page restyled but still with the hype headline, gradient text and lorem ipsum"></td>
    <td><img src="docs/images/flowai-with-desktop.png" width="100%" alt="A redesigned page with a new headline, flat surfaces and a product preview built in code"></td>
  </tr>
</table>

Same page, same prompt ("make it professional"). Without Atelier the agent restyled it and kept the problems the task was about: the hype headline, the gradient text, "Trusted by 10,000+ teams" and lorem ipsum. With it, the copy was rewritten, the broken image became a preview drawn in code, and nothing was invented without a label. One run on one page: see [Results](#results) for all of them and for the cost.

## Why

Ask an AI for a landing page and you get the same page: a purple gradient, glow, emoji for icons, "Supercharge your workflow", lorem ipsum, three equal buttons. Ask it to "make this professional" and it restyles the same structure and keeps the same problems. Atelier changes that with a process:

- **It asks how far to go.** Polish what exists, rework the composition, or reinvent from the job.
- **It audits before it edits,** on three layers (defects, experience and structure, strategy and content), and says when a page is already good.
- **It decides before it draws:** three different concepts, a choice with reasons, a style family, a stack and a plan you approve.
- **Tokens first, every state, a check not a feeling.**
- **Your stack, not ours:** Tailwind, React, Vue, Svelte, Astro, Angular, component libraries, server-rendered templates, plain CSS.
- **It judges its own render** with a six-point rubric and up to two rounds of fixes.

## Install

You need Node 18 or newer for the scripts. The screenshot scripts need Microsoft Edge or Google Chrome. The installer uses no network and never overwrites an existing install unless you pass the force flag.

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

Options: language `en`, `pt-br` or `es`. Scope `project` (default) or `user`. Tool `claude` (writes `.claude/skills/atelier`), `agents` (writes `.agents/skills/atelier`, read by Codex and other agents that use that folder) or `all`. Add a dry-run flag to preview.

By hand: copy `en/SKILL.md`, `en/references/` and `scripts/` into a folder named `atelier` inside your tool's skills folder. For a chat tool with no skills folder, paste `SKILL.md` and attach the references you need.

Claude Code is the tool used in the tests. Other agents should work because the skill is plain markdown in the Agent Skills layout, but they were not tested.

## Write a good prompt

Ask in your own words, or name the skill:

```
Build a landing page for my uptime monitor. Use atelier.
Redesign this dashboard so it stops looking generated. I want it at studio level.
Audit https://example.com and tell me how far a redesign should go.
Fix what looks AI-made in this React component, keep the rest.
```

The agent shows its questions, the audit and the plan before it builds. If the screen is already good, it says so and stops. Reply "ok" to accept all its suggested answers.

**The prompt is the biggest lever.** With the skill, a one-sentence prompt, a prompt with audience and facts, and a complete prompt with brand and references scored 9.0, 10.0 and 11.0 of 12 on average.

| Level | What you give | What you get |
| --- | --- | --- |
| Bare | The product and the type of page | A careful page, placeholders for missing facts, up to five questions |
| Basic | Plus who it is for, the job and the tone | A good page, two or three questions |
| Complete | Plus brand, facts, voice, imagery, stack and how far it may go | A distinctive page, almost no questions |
| Rich | Plus references and what to learn from each | The same, with a direction taken from what you like |

**Ten things worth saying:** the product and the job in one sentence, who uses it and when, **how far the skill may go** (polish, rework or reinvent), the feel in three concrete words, what must stay (name, colors in hex, fonts), the facts to use and nothing else, the voice, where the images come from, the stack and the language, and references with what to learn from each.

| Instead of | Say |
| --- | --- |
| "Make it professional. Keep the content." | "Rework it. Keep the goal and the facts. You may change the layout and the wording, list each change." |
| "Like Apple." | "The big numerals and quiet chrome of Apple's Fitness app. Learn the principle, do not copy." |
| "Add a hero image and testimonials." | "Draw the hero in code. Leave a placeholder for a customer quote, I will send a real one." |
| "Modern and clean." | "Warm paper neutrals, one olive accent, serif headlines, generous space." |

The **[prompting guide](docs/prompting-guide.md)** has the full checklist, the words that lock a result at polish, how to give references, fill-in templates (new page, redesign, repair, audit), the real prompts used in the tests, and a table of what to change when the result is not what you wanted.

## Examples

### Same skill, different instruction

One sign-up screen with nine fields. The skill is the same in all three results. What changed is the sentence that said how far it may go.

<table>
  <tr>
    <th width="25%">Original</th>
    <th width="25%">"Keep the sections and the content"</th>
    <th width="25%">"You may rethink what it asks for"</th>
    <th width="25%">Concept chosen, plan approved, built</th>
  </tr>
  <tr>
    <td><img src="docs/images/wayfare-1-original.png" width="100%" alt="A sign-up form with nine fields, tiny text and three colored social buttons"></td>
    <td><img src="docs/images/wayfare-2-keep.png" width="100%" alt="The same nine-field form, cleaner, with the same structure"></td>
    <td><img src="docs/images/wayfare-3-rethink.png" width="100%" alt="A two-field sign-up with Google and Apple first and a headline about the trip"></td>
    <td><img src="docs/images/wayfare-4-stamp.png" width="100%" alt="A passport stamp drawn in code on a flat teal field, a headline and three sign-up choices in a sheet"></td>
  </tr>
</table>

"Keep the sections and the content" locked the result at polish: a better looking form, the same nine fields. Allowing a rethink gave a screen that asks for two. The last one went through the concept step: three different concepts, one chosen with reasons, a plan approved, then built.

<details>
<summary>The prompts, word for word</summary>

Keep the structure:

> Redesign it so it looks professional and polished. Keep the product, the sections and what the content says.

May rethink:

> Redesign it to the quality of a top design studio's work, so that a person would say it was designed with a point of view. You may rethink the screen: what it asks for, in which order, how it is worded and how it is composed. Only two things must stay: the product (a travel app) and the job (a person can create an account, with Google, Apple or email).

The last one ran at studio depth with the brand (teal, Fraunces, Figtree), the feel (assured, adventurous, calm), the imagery rule (drawn in code) and a short list of moves taken from a before and after the user supplied. The full text is in the [prompting guide](docs/prompting-guide.md#8-prompts-that-were-used-in-the-tests) and in `tests/results/r8`.

</details>

### The same prompt, without and with Atelier

Three new products, each given the same complete prompt (brand, facts, voice, references).

<table>
  <tr>
    <th width="50%">Without Atelier</th>
    <th width="50%">With Atelier</th>
  </tr>
  <tr>
    <td><img src="docs/images/parcel-without.png" width="100%" alt="Parcel landing page without the skill: a big table hero and uppercase blue labels"></td>
    <td><img src="docs/images/parcel-with.png" width="100%" alt="Parcel landing page with the skill: a serif headline and a parcel list with the email it triggers"></td>
  </tr>
  <tr>
    <td><img src="docs/images/verde-without.png" width="100%" alt="Verde product page without the skill: very thin type and a hatched photo slot"></td>
    <td><img src="docs/images/verde-with.png" width="100%" alt="Verde product page with the skill: an olive field, a drawn bottle, a large headline and figures"></td>
  </tr>
</table>

<table>
  <tr>
    <th width="25%">Lap, without</th>
    <th width="25%">Lap, with</th>
    <th width="25%">Before the critique</th>
    <th width="25%">After the critique</th>
  </tr>
  <tr>
    <td><img src="docs/images/lap-without.png" width="100%" alt="Lap swim counter built without the skill"></td>
    <td><img src="docs/images/lap-with.png" width="100%" alt="Lap swim counter built with the skill: a huge lap number and one blue tap pad"></td>
    <td><img src="docs/images/critique-before.png" width="100%" alt="A sign-up page whose headline sits on dark hills and is hard to read"></td>
    <td><img src="docs/images/critique-after.png" width="100%" alt="The same page with the headline on the light sky and a clean layout"></td>
  </tr>
</table>

On these first screens the difference is small on the Parcel page and larger on the Verde page. What is clear in the numbers is reliability: every page built with the skill passes the checker, and none of the three without it does. The two right-hand images are a critique round: the page was built without the skill, the critique step scored it 8 of 12, moved the headline onto the light sky and fixed what the checker reported, then scored it 11 of 12.

<details>
<summary>The complete prompt used for Parcel</summary>

> Create a landing page for Parcel, a tool that tracks packages for small online shops. It is for shop owners who ship 20 to 200 parcels a week and get the same 'where is my order?' emails every day. Parcel connects to the carriers, shows every parcel's status in one list, and emails the customer when it ships, is delayed or is delivered. Sections: hero, how it works, features, pricing, FAQ, final call to action. Plans: Solo $12 per month up to 100 parcels; Shop $29 per month up to 500 parcels; Studio $59 per month up to 2,000 parcels. Tone: reassuring and plain. Brand: the name Parcel and the blue #1F4FD8, keep both. Fonts: Instrument Sans for the interface and Instrument Serif for headlines. Voice: dry, specific, a little wry, no exclamation marks. Facts to use, and nothing else: it supports DHL, UPS, FedEx, USPS, Royal Mail and 35 more carriers; customer emails go out in 8 languages; 14-day free trial, no card needed; shipment data is kept 12 months. Imagery: draw it in code, no photos. Stack: plain HTML, CSS and a little JavaScript in one file. References: the calm density and quiet color of Linear's marketing pages, the clear data tables of Stripe's dashboard, and the serif headlines of Basecamp's site. Learn the principles, do not copy. I want it to look like a design studio made it.

</details>

More examples, each with its prompt and numbers, are in [`tests/results`](tests/results).

## How it works

Three modes, one flow.

| Mode | When | Result |
| --- | --- | --- |
| **Create** | There is no UI yet | A new design system and the screens built on it |
| **Redesign** | A UI exists and the user wants a new look | A new visual system, as far as the chosen ambition allows |
| **Repair** | A UI exists but looks generated | Only the defects found in the audit are fixed |

Ambition decides what stays: **1 Polish** keeps structure, content and flow. **2 Rework** keeps the goal and the facts. **3 Reinvent** keeps only the product and the job. Depth scales the work: **Quick**, **Standard** (default) or **Studio**, which costs the most, and the skill says so before choosing it.

1. **Intake.** Rate the prompt from L0 (bare) to L3 (rich), ask the ambition question first, ask a few more questions with a suggested answer each, and write a brief with every guess marked. References (images, links, before and after pairs) are read into a list of moves, never copied.
2. **Audit** of any existing UI or live page: defects, experience and structure, strategy and content, scored, with an opportunity map and a recommended ambition.
3. **Concept and plan.** Job, minimum, moment, line, world, structure. One concept or three different ones. A style family, the stack, the design methods and a 15-item plan that lists what is needed from you. A playbook for the domain supplies the anatomy and the usual mistakes.
4. **Direction card, then tokens,** in the format your stack already uses.
5. **Build** layer by layer, with every state and an imagery policy (your material first, drawn in code when nothing else is in hand).
6. **Verify and critique:** the checker, renders at 1440, 768 and 390, measurements of contrast over images, empty bands and palette, the six-criterion rubric and up to two rounds of fixes.
7. **Report** with the scores, the assumptions and what was not checked.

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
  verify.mjs    static checker, 39 checks
  inspect.mjs   counts inputs, actions, type sizes, colors, spacing and states
  snapshot.mjs  saves a live page (with its CSS) and two screenshots
  shoot.mjs     desktop and mobile screenshots with headless Edge or Chrome
  probe.mjs     measures a screenshot: contrast over images, empty bands, palette
tests/          checker tests, fixtures, and every test run with its screenshots and results
docs/           prompting guide, test protocol, README images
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

Fifty-one runs by fresh agents (Claude Sonnet) over eleven rounds, saved in [`tests/results`](tests/results) with numbers and screenshots. The method is in [`docs/protocol.md`](docs/protocol.md), so you can repeat it.

| What was measured | Result |
| --- | --- |
| Checker | Every page built with the skill passes `verify.mjs`. Of the pages built without it, none passed (0 of 8 in the first four rounds, 0 of 3 in the benchmark, with 9 to 31 P1 findings each) |
| Invented content | Without the skill one run invented a named testimonial, stats and three prices, and two kept "Trusted by 10,000+", hype and lorem ipsum. With it, missing facts became labeled placeholders and sample data was labeled |
| Ambition | The same skill produced a nine-field sign-up when told to keep the structure and a three-choice one when allowed to rethink. The instruction mattered more than the skill |
| Prompt richness | With the skill, three products scored 9.0, 10.0 and 11.0 of 12 on average for a simple, a medium and a complete prompt |
| Skill against no skill | On the complete prompt, 11.0 against 10.3 of 12, a small gain, for 81 percent more tokens (about 130,000 against 72,000) |
| Audit | On a weak sign-up, a live site and a good page it recommended ambition 2, 1 and 1, advised against reinventing the live site, and found real problems in the good page that the checker missed |
| Critique | On three built pages it fixed an unreadable headline and a broken image, and stopped on the page that already passed. A critique pass costs about 85,000 to 93,000 tokens |
| Concept and plan | A studio-depth plan and build cost 178,000 tokens, 86 percent more than the best earlier run, for the same rubric score and a stronger picture |
| Playbooks | A playbook made the plan more complete and specific to the domain for about 10 percent more tokens, with the same central idea |
| Cost | Across the first eight pairs the skill used 14 to 56 percent more tokens, about 35 percent on average, and took 2 to 12 times longer |

Details: [`RESULTS-final.md`](tests/results/RESULTS-final.md), one file per round next to it, and [the benchmark](tests/results/RESULTS-r11-benchmark.md).

## Limits

Read these before you trust the numbers.

- One run per cell, one model, a handful of products. This shows a direction, not a statistical result.
- The agents with the skill ran the checker and scored themselves, so those columns favor them. My own scoring was one reviewer's, and in the benchmark I could tell the conditions apart by style, so it was not truly blind. Treat half a point as noise. I looked at the first screens of the pages, not every state.
- **The skill is not cheaper than a plain prompt.** It trades tokens and time for reliability: fewer defects, no invented facts, a stated plan, a measured result. On a rich prompt its visual gain over no skill was small.
- It can make a page cleaner and plainer. A bare prompt cannot reach the top, because the skill has to guess. Nothing in the tests had real photography.
- It rewrites copy it considers defective (hype, unverifiable claims, placeholders) and lists each change. Read the report if you wanted a headline kept.
- The stack files for Next.js, Nuxt, SvelteKit, shadcn/ui, MUI, Chakra, Mantine, Ant Design, Angular and the server-rendered stacks were written from knowledge of those APIs and were not run on real projects.
- The checker and the probe do not replace looking. Not tested: other AI tools than Claude Code, real devices, real screen readers.

## Languages

Complete in English, Brazilian Portuguese and Spanish. The folder names the language, file names stay in English, and the agent answers in the language of your request. If translations differ, trust the English.

## Works with RoundTable

[RoundTable](https://github.com/Terra47/RoundTable) is a separate set of rules for working in an orderly way with an AI assistant. If a project uses it, its design anchor (colors, identity, general feel) wins over any choice in this skill, and Atelier follows its ask, plan, one step, report flow.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. The most useful contribution is a test report: run a task with and without the skill and share the numbers, following [docs/protocol.md](docs/protocol.md).

## License

Created by Terra47. Open content under [CC BY-NC 4.0](LICENSE). You may use, copy and adapt it, as long as you credit Terra47 and do not use it commercially or sell the material or derivatives. The full text in the `LICENSE` file applies and covers the skill files and the scripts. Because the license restricts commercial use, it does not meet the OSI's technical definition of open source, which is why this README says open content.

# Concept and plan

Choose an idea before choosing a style, then write the plan the user approves. A concept is an answer to "what is this screen for and what is the one thing people will remember", not a palette.

## When to run it

| Depth | Ambition | What to do |
| --- | --- | --- |
| Quick | any | Skip. Write the idea in three lines inside the direction card |
| Standard | 1 | Skip the concepts. Go to the direction card |
| Standard | 2 or 3 | One concept and the main alternative you rejected, then the plan |
| Studio | any | Three concepts, the user chooses, then the plan |

## 0. Open the playbook

Pick the playbook for what is being built (`playbooks/`: landing, app-dashboard, auth-onboarding, ecommerce, portfolio-editorial, docs-blog, mobile-app, local-business). Use its anatomy as the starting structure, its patterns as the shelf the concepts choose from, and its frequent mistakes and checks as the bar. If the work spans two domains, read both. If none fits, say so and reason from the job.

## 1. Think in this order

Write one line for each. They feed every concept.

1. **The job.** "A person [who] needs to [do what] so that [outcome]." One sentence.
2. **The minimum.** What must be on this screen for the job to be done? List what the current screen asks for or shows, mark each item "needed now", "can wait" or "can go", and say what asks for the deferred items later.
3. **The moment.** The one dominant thing: an image, an object, a number, a sentence, an interaction. Say what it is and where the text sits against it.
4. **The line.** A headline with a point of view, in the product's voice. Test it: swap the product name for a competitor's. If it still fits, rewrite it.
5. **The world.** The place or material the product belongs to. It gives the metaphor, the palette's tint, the type and the visuals.
6. **The structure.** The sections or steps, in order, each with one job.

## 2. Three concepts, truly different

Concepts differ in at least two of: the moment, the structure, the voice, the world. Three palettes over one layout are one concept.

```
Concept <A | B | C>: <name>
Idea:       <one sentence>
Job and minimum:  <what stays on this screen, what moves later, what goes>
Moment:     <what, and where the text sits>
Line:       <the headline and the main button words>
World:      <place or material>
Structure:  <sections or steps in order>
Needs:      <images, data, libraries, anything not in hand>
Risk:       <the way it can fail>
```

Do not write a concept you would not be willing to build.

## 3. Choose

Score each concept from 0 to 2 on each criterion. The user chooses at Studio depth. At Standard, choose, say why, and name the rejected alternative.

| Criterion | Question |
| --- | --- |
| Serves the job | Does it make the job easier, faster or clearer? |
| Distinct | Does it pass the swap test for the line, and does the moment belong to this product? |
| Feasible | Can it be built well with the assets, stack and time in hand? Do not choose a concept that depends on a photo nobody has, unless the brief plans for one |
| Risk | Is the worst case acceptable? |
| Fit | Does it respect the brand anchors and the ambition level? |

A concept that scores 2 on "distinct" and 0 on "feasible" is a wish. Prefer the best feasible one.

## 4. Choose the style

Style comes from the concept's world, not from a trend. Pick one family, then set the dials and tokens from it (`direction.md`, `foundations.md`).

| Family | Signals | Fits | Watch for |
| --- | --- | --- | --- |
| **Editorial** | Serif display, wide measure, rules, quiet color | Content, culture, craft, finance with a voice | Slow scanning, weak buttons |
| **Technical** | Mono details, tight grid, neutral dark or light, precise data | Developer tools, monitoring, infrastructure | Cold, interchangeable |
| **Warm and human** | Soft neutrals, rounded shapes, friendly sans, real imagery | Health, food, education, community | Becomes childish |
| **Instrument** | Dense, tabular figures, small type, status color with meaning | Dashboards, operations, trading | Cramped, low contrast |
| **Photo-led** | A large image carries color and mood, quiet chrome, text on calm space | Travel, hospitality, fashion, events | Needs real images |
| **Illustrated** | A drawn system, one stroke, flat shapes | Onboarding, kids, tools with personality | Inconsistent drawing |
| **Raw** | Hard edges, high contrast, large type, few colors | Studios, culture, products with attitude | Hard to read, tiring |
| **Quiet luxury** | Dark or pale, generous space, thin type, one metal or color | Premium goods and services | Looks empty or cold |
| **Playful** | Bold shapes, saturated accent, big radius, motion with meaning | Consumer apps, games, youth | Noise, accessibility |

Combine at most two families, and say which leads.

## 5. Choose the stack and the methods

- **The project's stack first** (`stacks/detect.md`). Never move a project to another stack.
- **Greenfield with no stack named**, choose by the job and ask only if it changes the result:

| Project | Default |
| --- | --- |
| One page or a few static pages | Plain HTML and CSS, tokens as custom properties |
| Content site with several pages and little state | Astro |
| App with state, routing and forms | React with Next or Vite, Vue with Nuxt, or Svelte with SvelteKit, by the user's preference |
| Needs speed and a component base | Tailwind with a copy-in component set (shadcn/ui or similar) |
| Dense enterprise data | A full library such as MUI or Ant Design, themed |
| Content managed by others | The CMS theme system (`stacks/server-rendered.md`) |

- **Add no dependency** the platform already covers.
- **Design methods** (`methods.md`): name the two or three that decide this plan and what each decides. For example, Hick's law for the number of choices, Gestalt for grouping, Fitts's law for tap targets, Nielsen's heuristics for the states list.

## 6. The plan

The plan is what the user approves. Keep it to one page at Standard depth and fuller at Studio. Every line answers a question the build would otherwise guess.

```
1  Brief:        level, ambition, depth, assumptions (from intake)
2  Audit:        the scores and the opportunities taken (if a UI exists)
3  Concept:      the chosen one, the rejected alternatives, why
4  Flow:         screens or sections in order, each with its job and what it asks for
5  Style:        family, dials, palette, type, signature, moment
6  Stack:        framework, styling method, library, and the methods used
7  Tokens:       the token names and the main values
8  Components:   the list, with the states each needs
9  Imagery:      the source of every image, the slots, alt text, prompts for any that are missing
10 Copy:         the headline and voice rules, what is written new, what claims need proof
11 Build:        the order and the checkpoints
12 Verify:       what is checked and at which widths
13 Risks:        what could fail, and the fallback
14 Cost:        the depth, and the effort in plain words
15 Needed from you: the facts, files, numbers and decisions not in hand (addresses, phone numbers, real names, image files, legal or brand checks). Leave a visible placeholder or leave the item out. Never invent them
```

## 7. Approval and change

Show the plan and wait for approval, unless the user said to go ahead. After approval, a change of concept, ambition or stack is a new decision: say so, say what it costs, and confirm it. Small choices inside the plan do not need confirmation.

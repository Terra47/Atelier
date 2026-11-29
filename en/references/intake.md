# Intake

Get the information that changes the design in the fewest questions, and decide how far to go. The output is a brief the user can approve before any design work starts.

## 1. Rate the prompt

Count what the request or the project already tells you.

Signals: the product and the job of the screen, the audience, the tone or feeling, brand anchors (colors, fonts, logo), content (copy, sections, prices), references (images, links, competitors), constraints (stack, devices, accessibility, deadline).

| Level | Signals present | Name |
| --- | --- | --- |
| L0 | 0 or 1 | Bare |
| L1 | 2 or 3 | Basic |
| L2 | 4 or 5, with brand, type or content among them | Complete |
| L3 | 6 or 7, with references or typography among them | Rich |

The result improves with the level, because every missing signal is something the skill has to guess. Say the level in one line, and say what one more answer would unlock. A bare prompt gets a safe, good result. A rich one can get a distinctive result.

## 2. Ambition comes first

Ask how far to go before anything else, unless the user already said.

| Ambition | Meaning | Keeps | Changes |
| --- | --- | --- | --- |
| **1 Polish** | Make what exists look professional | Structure, content, order, flow | Visual system, defects, states |
| **2 Rework** | Same goal and content meaning, new composition | The goal, the facts, the brand anchors | Layout, hierarchy, wording, what is shown first, what is removed |
| **3 Reinvent** | Start from the job, not from the screen | The product and the job only | Everything else, including the flow and the number of steps |

For a new UI (Create) the same scale reads: 1 conventional (familiar patterns with its own colors and type), 2 distinct (familiar structure with its own idea and one memorable moment), 3 bold (break the category's habits where that helps the job).

Defaults when the user says to go ahead without answering: Repair is 1, Redesign is 2, Create is 2. When the user asks for "professional", "like this reference" or "as good as the after", the answer is 2 or 3. Do not infer 1 from the words "keep the product". Ask. In the Wayfare diagnostic the same skill produced a nine-field form at ambition 1 and a two-field form at ambition 3, so this choice decides the result more than any other.

## 3. Ask few, good questions

- Ask in one message. Number the questions. Give each a suggested answer in brackets, so that "ok" works, and say in a few words what it changes.
- Maximum by level: L0 five, L1 three, L2 two, L3 none or two (confirm what you extracted).
- Never ask what you can read in the code, see on the screen or infer. State it as an assumption in the brief instead.
- Order: ambition, job and audience, voice, anchors, imagery, constraints.
- If the user says to go ahead, ask nothing. Write the assumptions into the brief and mark each one.

| Topic | Question | Ask when |
| --- | --- | --- |
| Ambition | "How far may I go: polish what is there, rework the composition, or reinvent from the job? [rework]" | Always, unless said |
| Job | "What is the one thing a visitor must do or understand on this screen? [the main action you named]" | The job is unclear |
| Audience | "Who uses it, where, how often? [a guess from the product]" | L0 and L1 |
| Voice | "Three words for how it should feel, not clean, modern or premium. [two or three drawn from the product]" | No tone given |
| Anchors | "Do you have brand colors, a logo or fonts to keep? [none, you pick]" | No brand found in the code |
| Imagery | "Where do the pictures come from: you supply them, sample images by URL marked as sample, or drawn in code? [drawn in code]" | A hero or content needs images |
| Content | "Is the text final, or may I rewrite weak copy and list each change? [rewrite and list]" | Redesign and Repair with existing copy |
| Stack | "Which stack and styling method? [what I found in the project]" | Not detectable |
| References | "Any sites, apps or screens you like, and what exactly do you like in them? [none]" | L0 to L2 |

## 4. The brief

Write it, then ask the user to confirm or edit. Mark every guess with an asterisk.

```
Level: L0 to L3      Ambition: 1, 2 or 3      Depth: quick, standard or studio
Product and job:  <one sentence each>
Audience:         <who, where, when>
Voice:            <three words>
Anchors kept:     <colors, fonts, logo, or none>
Imagery:          <supplied | sample URLs marked as sample | drawn in code>
Content policy:   <final | rewrite and list every change>
Stack:            <detected>
References:       <what each one gave, see references.md>
Assumed:          <every guess, marked *>
```

## 5. Depth

Choose from the ambition, the level and the size. Say the choice and its cost before starting.

| Depth | When | Runs |
| --- | --- | --- |
| **Quick** | A small job, or L0 with a go-ahead | The quick sheet, one direction, the build, `verify.mjs` and one look at the render |
| **Standard** | The default | Audit when a UI exists, direction card, system, build, verify and the render check |
| **Studio** | Ambition 3, several pages, a rich prompt with references, or the user asks | Everything in standard, plus the reference sheet, three concepts for the user to choose from, a written plan to approve, and a critique pass on the render |

Studio costs the most tokens. Never choose it silently.

## 6. After the answers

Update the brief. If references were given, read `references.md` and write the reference sheet. Then continue to the audit or the direction card. A change of ambition later in the work is a change of plan: say so and confirm it.

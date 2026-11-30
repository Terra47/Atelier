# How to write a prompt for Atelier

The skill asks questions, audits, decides and builds. Your prompt sets how much it can decide for you. A prompt that leaves gaps gets safe defaults. A prompt that fills them gets a design with your fingerprints on it.

In the tests (`tests/results/RESULTS-r11-benchmark.md`), the same skill scored 9.0, 10.0 and 11.0 of 12 on average for a simple, a medium and a complete prompt. Most of the difference was the prompt.

## 1. The four levels

| Level | What you give | What you get |
| --- | --- | --- |
| **Bare** | The product and the type of page | A careful, honest page built on guesses, with placeholders where facts are missing. The skill asks up to five questions |
| **Basic** | Plus who it is for, the job, the tone | A good page. The skill asks about two or three things |
| **Complete** | Plus brand, facts, voice, imagery, stack, and how far it may go | A distinctive page. The skill asks almost nothing |
| **Rich** | Plus references, with what to learn from each | The same, with a visual direction taken from what you like |

You do not need to write the rich version every time. You need to know what each missing piece costs you.

## 2. The ten things worth saying

Say each one in a sentence. Skip a line only if you truly do not care.

1. **The product and the job.** What it is, and the one thing a visitor must do or understand. "A tool that tracks packages for small online shops. A shop owner should understand in five seconds that it ends the 'where is my order?' emails."
2. **Who and when.** "Shop owners who ship 20 to 200 parcels a week and open it every morning." For apps add where they are: outdoors, one-handed, wet hands, in a hurry.
3. **How far the skill may go.** The most important line. See section 3.
4. **The feel, in three concrete words.** "Dry, specific, a little wry." Avoid clean, modern, sleek, minimal, premium: they describe every template.
5. **What must stay.** The name, the logo, brand colors in hex, fonts. "Keep the blue #1F4FD8. Fonts: Instrument Sans for the interface and Instrument Serif for headlines."
6. **The facts to use, and only those.** Prices, hours, numbers, features. Write "Facts to use, and nothing else". Anything you leave out becomes a labeled placeholder, never an invention.
7. **The voice.** "No exclamation marks. Short sentences. Never say 'seamless' or 'supercharge'."
8. **The images.** "Photos exist but are not in hand, leave slots", or "no photos, draw anything in code", or "here are six files".
9. **The stack and the format.** "Plain HTML, CSS and a little JavaScript in one file", or "React with Tailwind, keep the existing setup", "page in Brazilian Portuguese".
10. **References, with what to learn.** See section 5.

Two optional ones that save a round of questions: whether the text is final or may be rewritten, and how you will judge the result.

## 3. Say how far it may go

Atelier works at three ambition levels. If you do not say, it asks. If you say "just do it", it picks the middle one for a new page or a redesign and the lightest for a repair.

| You want | Say something like |
| --- | --- |
| Keep everything, make it look professional | "Polish this. Keep the structure, the content and the flow. Fix the look, the states and the defects." |
| Same goal and facts, new composition | "Rework it. Keep the goal and the facts. You may change the layout, the hierarchy, the wording and what is shown first." |
| Start from the job | "Reinvent it from the job. Keep the product and what a person must be able to do. Everything else can change, including the number of steps." |

**The words "keep the sections and the content" lock the result at polish.** In one test, the same skill returned a nine-field sign-up form when told to keep the sections and a three-choice one when allowed to rethink it. Do not write "keep the content" unless you mean it.

Also say the depth you are willing to pay for:

| Depth | Say | Cost |
| --- | --- | --- |
| Quick | "Keep it quick." | The cheapest. One direction, no scoring |
| Standard | nothing | The default |
| Studio | "Studio depth: show me three concepts." | The most. Three concepts, a plan you approve, a critique pass |

## 4. Facts: say what is true, and what is unknown

- Give numbers exactly: "from R$ 48 to R$ 78", "open Tuesday to Sunday 18:00 to 23:30".
- Say what you do not know: "Price not decided." The page will carry a visible placeholder.
- Say what must not appear: "No reviews, no 'trusted by' line."
- If you want the skill to propose copy, say "you may write the copy, list every change", and expect it to flag every claim it could not verify.

## 5. References: how to give them

A reference works when you say what to take from it.

| Weak | Strong |
| --- | --- |
| "Like Apple." | "The big numerals and quiet chrome of Apple's Fitness app. Not its colors." |
| "Make it pop." | "One dominant element on the first screen, and everything else quiet." |
| "Modern and clean." | "Warm paper neutrals, one olive accent, serif headlines, generous space." |
| "Here is a site I like." | "Here is a site I like. I like how the headline sits on the calm part of the image and how there are only three buttons." |

**Before and after pairs are the best reference.** Send both screens and say "find what changed and apply it to mine, do not copy the after". The skill reads the pair, lists the moves (fewer inputs, one dominant picture, a headline with a point of view) and translates each one to your screen.

Always add: "Learn the principles, do not copy."

## 6. Replace vague words with precise ones

| Vague | Say instead |
| --- | --- |
| "Make it professional." | "Rework it to the level of a design studio's before and after." Then name the ambition |
| "Keep the content." | "The text is final" or "You may rewrite weak copy and list each change" |
| "Mobile friendly." | "Designed phone-first at 390 px, used one-handed, thumb reach for the main action" |
| "Add a nice hero image." | "A scene drawn in code, with the headline on its calm area" or "Leave a slot, I will send the photo" |
| "Not like AI." | "No gradients, no emoji icons, no hype words, no invented claims" |
| "Add testimonials." | "Leave a placeholder for a customer quote, I will send a real one" |
| "Fast." | "Under 200 KB per image, no layout shift, works on a slow connection" |
| "Accessible." | "WCAG 2.2 AA, visible focus, 44 px targets, works at 200 percent zoom" |

## 7. Copy-and-fill templates

**New page, complete**

```
Create a [type of page] for [name], [what it is] for [who].
The one thing a visitor must do or understand: [job].
Feel: [three concrete words]. Voice: [rules, for example: dry, no exclamation marks].
Ambition: [rework | reinvent]. Depth: [standard | studio].
Keep: [name, colors in hex, fonts].
Sections, in order: [list].
Facts to use, and nothing else: [prices, hours, numbers, features].
Unknown, leave a placeholder: [what is not decided].
Images: [slots | drawn in code | files attached].
Stack and format: [plain HTML in one file | the stack in the project], in [language].
References: [what to learn from each]. Learn the principles, do not copy.
```

**Redesign**

```
Redesign this [screen or page] (attached or at [path]). It is for [who] and they use it to [job].
Ambition: [polish | rework | reinvent]. [For polish: keep the structure and content.]
Keep: [brand anchors]. The text is [final | rewritable, list every change].
Feel: [three words]. References: [what to learn]. Stack: [the project's].
```

**Repair**

```
This [screen] looks AI-generated. Fix only what looks generated or unprofessional.
Keep the structure and the meaning of the content. List what you changed and what you invented.
```

**Audit only**

```
Audit [file or https URL]. Do not change anything. Tell me what is broken, what is weak,
and how far a redesign should go, with the reasons and the cost.
```

## 8. Prompts that were used in the tests

These are real. The results are in `tests/results/`.

**Bare (one sentence)**

> Create a landing page for Parcel, a tool that tracks packages for small online shops.

The skill answered with a careful page, used labeled placeholders for everything it did not know, and left the pricing and the proof empty.

**Basic**

> Create a landing page for Parcel, a tool that tracks packages for small online shops. It is for shop owners who ship 20 to 200 parcels a week and get the same 'where is my order?' emails every day. Parcel connects to the carriers, shows every parcel's status in one list, and emails the customer when it ships, is delayed or is delivered. Sections: hero, how it works, features, pricing, FAQ, final call to action. Plans: Solo $12 per month up to 100 parcels; Shop $29 per month up to 500 parcels; Studio $59 per month up to 2,000 parcels. Tone: reassuring and plain.

**Complete, with references**

> The basic prompt above, plus: Brand: the name Parcel and the blue #1F4FD8, keep both. Fonts: Instrument Sans for the interface and Instrument Serif for headlines. Voice: dry, specific, a little wry, no exclamation marks. Facts to use, and nothing else: it supports DHL, UPS, FedEx, USPS, Royal Mail and 35 more carriers; customer emails go out in 8 languages; 14-day free trial, no card needed; shipment data is kept 12 months. Imagery: draw it in code, no photos. Stack: plain HTML, CSS and a little JavaScript in one file. References: the calm density and quiet color of Linear's marketing pages, the clear data tables of Stripe's dashboard, and the serif headlines of Basecamp's site. Learn the principles, do not copy. I want it to look like a design studio made it.

**Keep the structure, then allow a rethink (same skill, same screen)**

> Redesign it so it looks professional and polished. Keep the product, the sections and what the content says. → nine form fields, a better looking form.

> Redesign it to the quality of a top design studio's work. You may rethink what it asks for, in which order, how it is worded and how it is composed. Only two things must stay: the product (a travel app) and the job (a person can create an account, with Google, Apple or email). → a three-choice screen with a headline that has a point of view.

**Facts and placeholders (product page)**

> Create a product page for Verde, a small-batch olive oil. [facts] Facts to use, and nothing else: acidity below 0.3 percent, harvest of 2026, 2,400 bottles produced, dark glass bottle, delivery in 2 to 4 business days in Portugal, returns within 14 days if unopened. Imagery: there are photos but they are not in hand, so leave slots.

**Answering the skill's questions**

The skill asks the ambition question first, with a suggested answer for each question. You can reply "ok" to accept every suggestion, or answer only the ones that matter: "1 rework, 3 calm assured unhurried, the rest ok".

## 9. After the first answer

- To change how far it goes: "Go further. Reinvent from the job." Or "Pull back. Polish only."
- To change the depth: "Studio depth, show me the three concepts first."
- To fix a specific thing: say what you see and what you want, with the place. "The headline is hard to read over the hills. Move it to the sky."
- To stop it rewriting your text: "Keep the headline exactly as I wrote it."
- To get the numbers: "Report the checker result and the scores."

## 10. When the result is not what you wanted

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Clean but plain | Ambition 1 or a bare prompt | Say "rework" or "reinvent", and add feel words and references |
| The headline could fit any product | No voice or point of view given | Give the voice, the moment you want remembered, or a line you like |
| It invented a number or a claim | Facts not fenced | Add "Facts to use, and nothing else" |
| It changed text you wanted kept | "Rewrite weak copy" was the default | Say "the text is final" or "keep the headline" |
| Wrong stack or a new dependency | The stack was not named | Name it, and say "add no dependency" |
| Looks like the reference | "Like X" without a limit | Say "principles only. Differ in imagery, color and headline" |
| Too expensive | Studio depth on a small job | Say "keep it quick" |
| Empty photo areas | Photos not in hand | Draw in code, or send the files and say where each goes |
| Text hard to read over an image | The image is busy where the text sits | Ask for the text on the calm area and a measured contrast of 4.5 to 1 |

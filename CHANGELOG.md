# Changelog

## 0.2.0

The skill moves from cleaning up generated UI to designing it.

**Added**
- Intake: a prompt is rated from L0 to L3, the ambition question comes first (polish, rework, reinvent), questions carry a suggested answer, and the result is a brief with every guess marked. Depth levels (quick, standard, studio) scale the work.
- Reference reading: images, links and before and after pairs become a reference sheet and a list of moves. Principles are borrowed, layouts are not copied.
- A three-layer audit (defects, experience and structure, strategy and content) with scores, an opportunity map and a recommended ambition. It says when a page is already good and stops.
- A concept and plan step: three different concepts at studio depth, a choice by criteria, nine style families, stack and design-method selection, and a 15-item plan that lists what is needed from the user.
- Eight domain playbooks (landing, apps and dashboards, sign-up and onboarding, e-commerce, portfolio and editorial, docs and blog, mobile app, local business) and an imagery policy (a source ladder, art briefs, drawing in code, text over images, delivery).
- A critique step: a six-criterion rubric, a gate by ambition level, tests (blink, squint, grayscale, swap, remove, thumb, zoom) and up to two rounds of fixes.
- Scripts: `inspect.mjs`, `snapshot.mjs` and `probe.mjs`. `verify.mjs` grows from 27 to 39 checks (autocomplete, labels, title, heading order, link and button text, alt quality, image dimensions, first image lazy, font display, autoplay, text over image, missing assets).
- Stack files for Tailwind, React and Next, Vue and Nuxt, Svelte and SvelteKit, Astro, Angular, Solid, Qwik, Lit, component libraries, CSS architectures, server-rendered stacks and token formats, plus a methods reference.
- Tests and fixtures for every addition, with the results of eleven rounds of runs.

**Changed**
- The workflow has eight steps. The old "keep the sections and content" rule now depends on the ambition level.
- Text under 12 px is a P0 in both the audit and the checker.
- The probe ignores soft letter edges when it measures contrast.

**Known limits**
See the Limits section of the README. The skill is not cheaper than a plain prompt, and its visual gain over no skill was small in the benchmark.

## 0.1.0

First release: three modes (create, redesign, repair), a seven-step workflow, tokens first, a static checker, screenshots, and the references in English, Portuguese and Spanish.

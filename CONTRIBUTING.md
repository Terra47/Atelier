# Contributing

Thanks for helping. Atelier is markdown and two small scripts, so most changes are easy to review.

## The most useful contribution: a test report

Run one task with and without the skill and share the numbers. Follow [docs/protocol.md](docs/protocol.md) so results can be compared. Open an issue with the task, the model, the tokens and time for each run, the checker output, and screenshots. Negative results are as useful as positive ones.

## Changing the skill

- **English is the source.** Change `en/` first. Then update `pt-br/` and `es/` so the three have the same files and the same structure. A pull request that changes only one language needs a note saying why.
- **Keep the files short.** The skill is read by an AI that pays for every line. Prefer a table or a rule over an explanation. Read a file only once per step.
- **Every rule needs a reason.** If a rule came from a test, say which one. If it is taste, label it as taste in the description.
- **No copied text.** Write in your own words. Do not paste from other skills or style guides.
- **Do not name a trend as a fix.** Removing one trend by adding another (glass, neon, bento grids) is the same defect.

## Changing the scripts

- No dependencies. Node 18 or newer.
- A new check in `scripts/verify.mjs` needs a test in `tests/verify.test.mjs`: one case that must trigger it and the clean fixture must still pass. Run `npm test`.
- Prefer a missed defect over a false alarm. A checker that cries wolf gets ignored.

## Stack files

A file in `references/stacks/` should say where the tokens go, how to theme (not override) the library, what accessibility the library gives, and which defaults are the signs of an unstyled result. If you have run it on a real project, say which version. If you have not, say so in the pull request.

## Pull requests

One topic per pull request. Describe what changed and how you checked it. Do not commit `node_modules`, `dist` or lock files from test projects.

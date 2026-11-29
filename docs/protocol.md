# Test protocol

How the runs in `tests/results` were made, so you can repeat them or compare your own.

## Setup

- One fresh agent per run, so nothing carries over. The same model for every run (these used Claude Sonnet).
- One folder per run. The agent works only in that folder. The "with" agent may also read the skill files and run the scripts.
- A task is given as a short prompt. "Simple" is one sentence. "Complete" adds audience, sections, prices and tone. "Complex" is an app screen with states. "With references" adds a brand and inspirations. "Redesign" and "Repair" start from `tests/fixtures/vibecoded-landing.html`.
- The "with" prompt adds: use the skill, follow its workflow, treat the direction card as approved because the user is not available, and put the report in the final reply.
- No instruction about design quality is added to either side beyond the task itself.

## What is recorded

- Tokens, tool calls and time, as reported by the harness for each agent.
- `node scripts/verify.mjs <output>`: P0, P1 and P2 counts.
- Screenshots from `node scripts/shoot.mjs <output>`: 1440 wide, and 390 wide in an iframe because headless browsers refuse narrow windows. For a built app, serve the build over http and pass the URL.
- A review by eye of the desktop screenshot, written down with the defects seen.
- For framework projects: `npm install` and the build, to prove the code is valid.

## Rules for fair reading

- Say how many runs each cell has. One is not a result.
- Say that agents with the skill ran the checker themselves.
- Report cost as extra tokens against the same task without the skill, for every pair, including the ones that look bad.
- Report what was not checked: other viewports, other themes, real devices, screen readers.
- Do not average quality scores across tasks. Describe each pair.

## Reproduce a pair

1. Copy the fixture or an empty folder to `run-without` and `run-with`.
2. Give each agent the same task prompt. Add the skill instruction only to `run-with`.
3. Record tokens and time. Run the checker on both outputs. Take screenshots.
4. Write the table. Share it in an issue.

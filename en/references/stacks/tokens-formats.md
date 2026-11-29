# Token formats

The values come from `foundations.md` and the direction card. This file says how to write them in the format the project uses.

## Three tiers
1. **Primitive:** raw values (`--gray-900: #1f1b16`, `--space-4: 16px`).
2. **Semantic:** roles that components use (`--text`, `--surface`, `--accent`, `--border`). Themes change these.
3. **Component:** optional, for a component's own choices (`--button-radius`). Add only when a component needs its own knob.

Components read tiers 2 and 3 only.

## Formats
| Where | Format |
| --- | --- |
| Plain CSS, CSS Modules, most frameworks | Custom properties on `:root`, themed under `[data-theme="dark"]` |
| Tailwind v4 | `@theme { --color-*, --spacing, --radius-*, --font-* }` |
| Tailwind v3 | `theme.extend` in the config, ideally pointing at CSS variables |
| Sass | CSS variables first, Sass maps only to generate them |
| TypeScript theme objects (MUI, Chakra, Mantine, vanilla-extract) | The library's theme object, with the semantic names as keys |
| shadcn/ui | The named variables in `globals.css` and `--radius` |
| WordPress block themes | `theme.json` palette, font sizes, spacing sizes and shadow presets |
| Design tool handoff | W3C Design Tokens JSON (`{ "$value": ..., "$type": ... }`), Figma Variables, built with Style Dictionary into the formats above |

## Rules
- One source of truth. If the project already has tokens, extend them. Do not add a parallel set.
- Names say role, not value: `--accent`, not `--purple`.
- Dark theme changes semantic tokens, never component CSS.
- Document the tokens in the report: a table of names and values, so the next person can change one place.

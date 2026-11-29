# Components

Build each component once from the tokens, give it every state, and reuse it. Same role, same look.

## Buttons

- One primary per view. A secondary sits beside it, quieter. Everything else is a text button or link.
- Heights 32 (compact), 40 (default), 48 (hero or touch). Side padding 1.5 to 2 times the vertical padding.
- Primary: accent fill with `accent-ink`, or the text color as fill on neutral designs. Secondary: surface with a hairline border.
- States: hover is a small surface or color step, active moves 1px or scales to 0.98, focus-visible shows a 2px ring offset 2px, disabled lowers contrast and sets `aria-disabled` or `disabled`, loading keeps the width and shows a spinner or label change.
- Label is a verb plus object: `Save changes`, `Start trial`. No periods.

## Forms

- Label above the field, always visible. Placeholder shows an example, never replaces the label.
- Field height 40 to 48, radius from the control token, 16px text so mobile browsers do not zoom.
- Helper text below in `text-2`. Error replaces it, in the error color with an icon and words, never color alone.
- Validate on blur, then live once an error has shown. Say what to do: `Use at least 8 characters`.
- Set `type`, `autocomplete`, `inputmode` and `required` correctly. Group long forms into sections with headings.
- One column by default. Pair two short fields only when they belong together (city and postal code).

## Navigation

- Top bar: logo, the real links, one action. Log in is a text link. Height 56 to 64.
- Sidebar: 240 to 280 wide, rows 32 to 36 tall with 2 to 4 between them, icons in one column, section labels 24 above and 8 below.
- Active item: a surface step and a hairline, not a gradient. Mark it with `aria-current`.
- Mobile: links collapse into one menu control, or a bottom bar of at most five items with labels.

## Cards and surfaces

- One surface step and a hairline, or a small neutral shadow. Not both heavy.
- Cards in a row share padding (20 to 24) and radius. Content inside follows the nested radius rule.
- Interactive cards are fully clickable, show a hover surface step, and have a focus ring. Static cards do not pretend to be clickable.

## Tables and lists

- Header is quiet: small, `text-2`, sentence case. Rows 40 to 48 with a hairline between, no heavy zebra.
- Text aligns left, numbers align right with tabular figures, one format per column. Units go in the header.
- Sticky header on long tables. Row hover is a faint surface step. Selected and focused rows must look different from each other.
- Empty table: a short reason and the next action. Never an empty frame.

## Charts

- One main chart, clearly the largest data element. Other data uses a different form: a ranked list with thin bars, or a short table.
- Pick the type from the data: trend as line, comparison as bars, share as one stacked bar or list, goal as progress bar.
- One accent per chart for the series that matters, everything else in neutral steps. Several hues only when series must be told apart.
- Muted grid, muted labels, direct labels over a legend when possible, units on the axis.

## Stat cards

- Label, large figure, change with its reference (`+12% vs last month`). Nothing else.
- Cards in one row share height. Vary widths across rows so the grid has rhythm.

## Overlays and feedback

- Modal: one purpose, a title, one primary action, close on Escape and outside click, focus trapped and restored.
- Menus and popovers open where they were triggered, fade and rise 6 to 10px.
- Toast: short, at the corner, 4 to 6 seconds, with undo when the action can be undone.

## States every view needs

| State | Rule |
| --- | --- |
| Empty | Say why it is empty and give the next action |
| Loading | Skeleton with the final layout, no layout shift |
| Error | Say what failed and what to try, offer retry |
| Partial | Show what loaded, mark what did not |
| Success | Confirm quietly, keep the user's place |

## Icons

One set, one size (16 or 20), one stroke (1.5), in the text role color. Icons that add nothing are removed. Icon-only buttons have an accessible name.

# Audit

List every defect with where it lives. Mark it P0 (breaks use or trust), P1 (clearly looks generated or inconsistent) or P2 (polish). Fix in that order.

## Color and surface

- P1: Hue-to-hue gradients on backgrounds, cards, buttons or active items, especially purple to blue or pink.
- P1: Gradient text in headings, numbers or logos.
- P1: Colored glows, colored shadows, neon borders, blurred blobs behind content.
- P1: Glass cards with a bright inner edge.
- P1: Five near-identical tints for text. Three roles are enough.
- P1: Everything is highlighted, so nothing leads.
- P2: Pure black or pure white surfaces with no tint when the product has a world.

## Type

- P1: Heading weight 800 or 900, or bold everywhere.
- P1: Body or heading weight 300 or lighter, or 400 headings that look thin against their size.
- P1: Uppercase labels with wide tracking used for ordinary labels.
- P1: Negative letter spacing on small text.
- P1: More than four sizes or three weights in one view.
- P2: Numbers in mixed formats, or without tabular figures in columns.
- P2: Italic used for emphasis.
- P0: Body text below 14px, or line length over 80 characters.

## Spacing and layout

- P1: Values off the scale (13px, 7px, 31px) and one-off margins.
- P1: Rows of one list with different heights or gaps.
- P1: A group closer to its neighbors than to its own items.
- P1: Cards in one row with different padding.
- P1: Everything centered and stacked, headline, text, buttons, picture.
- P1: An app squeezed into a narrow centered column.
- P0: Horizontal scroll at 390px, overlapping elements, clipped text.
- P1: A preview or card cut off at an edge, showing half a line of text.
- P1: A block floating alone beside empty space, or an empty band taller than the section spacing.

## Icons and imagery

- P1: Emoji used as icons or bullets.
- P1: Mixed icon sets, sizes or stroke widths.
- P1: Glossy 3D blobs, orbs, floating cubes, circuit lines, robots, brains.
- P1: Text, fake logos or fake UI baked into an image.
- P2: Image edges that do not blend into the page.

## Components

- P0: Controls with no visible focus, or color as the only signal for state.
- P1: Missing hover, active, disabled, empty, loading or error states.
- P1: Every element a full pill.
- P1: Several primary buttons in one view.
- P1: Rainbow bars in one chart, glowing bars, equal charts side by side.
- P1: Stat cards padded with sparklines, icons, colored icon tiles or mini bars.
- P1: Pill badges such as `New`, `Beta` or `PRO` on everything.
- P2: A logo made of a gradient tile and a sparkle.

## Copy

- P1: Greeting headlines, exclamation marks, hype words (supercharge, seamless, unlock, magic, revolutionize).
- P1: A headline that fits any product.
- P1: Placeholder data, lorem ipsum, `[X]`, `123,456`.
- P1: Unverifiable claims (`Trusted by 10,000+ teams`, `10x faster`), five stars with no source.
- P2: Periods on short labels, `Search anything...` where `Search` works.

## Motion

- P1: Looping pulse, ping, shimmer, float or parallax on things that are not live.
- P1: `transition: all`, bounce or overshoot, hover scale on cards.
- P1: Animating width, height, top, left or large blurs.
- P2: Many different easings and durations.

## Code health

- P0: Images, fonts, scripts or styles that point to files that do not exist.
- P1: A component library left at its default theme, or overridden with `!important` instead of themed.
- P1: Colors, sizes or shadows hard-coded outside the token file.
- P1: `div` used for buttons and links, missing labels, missing `alt`.
- P1: Fixed pixel widths that break at other viewports.
- P2: Unused CSS, duplicated rules, `!important` used to win fights.

## Decide how much to change

- Many P1 across color, type and copy: full pass.
- A few P1 and P2 on a designed screen: repair only those, keep the system.
- Nothing above P2: say the screen is good, suggest at most three refinements with exact values, and stop.

# Foundations

Default values for the token file. The dials from the direction card move them. When the project already has a good system, keep its values and fix only how they are used.

## Spacing

Base unit 4px, steps on a scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.

- Inside controls: 8 to 16. Between related items: 4 to 12. Between groups: 16 to 32. Between sections: 48 to 96 (landing 96 to 160).
- Space inside a group is always smaller than space between groups.
- Equal things get equal space. All rows of a list share one height and one gap.
- Density dial: 1 uses the upper values, 5 the lower values and compact row heights.

## Layout

- Content width: prose 60 to 72 characters, reading column 680px at most, app content 1200 to 1440px, landing container 1120 to 1200px.
- Gutters: 16 on mobile, 24 on tablet, 32 to 48 on desktop.
- Breakpoints: 480, 768, 1024, 1280.
- Apps fill the viewport: sidebar 240 to 280px, fluid content, header 56 to 64px.

## Color

Ramp roles, light and dark alike: `bg`, `surface`, `raised`, `border`, `text`, `text-2`, `text-3`. One `accent`, one `accent-ink` for text on accent, and four muted semantic colors.

- Tint the ramp toward the world at 2 to 6 percent saturation. Surfaces never read as a color.
- Borders are the text color at 8 to 12 percent opacity.
- Text contrast: 4.5 to 1 for body and for text on accent, 3 to 1 for large text and for UI borders that carry meaning.
- Accent covers a few percent of the screen: the primary action, the selection, one key figure.
- Dark theme builds depth from surface steps and hairlines. Light theme uses small neutral shadows.

## Type

Pick by character, all free:

| Character | Interface | Partner |
| --- | --- | --- |
| Exact, technical | Inter, Geist, IBM Plex Sans | a mono for figures |
| Warm, human | DM Sans, Figtree, Instrument Sans | a serif for display only |
| Editorial, crafted | Source Sans 3, Inter | Newsreader, Fraunces for headlines |
| Playful, bold | Space Grotesk, Bricolage Grotesque | a mono for small labels |

Scale on a ratio of 1.2 (dense) to 1.333 (airy): 12, 14, 16, 18, 22, 28, 36, 48, 64.

- Body 16 on content pages, 14 in dense apps. Line height 1.5 to 1.65 for body, 1.1 to 1.25 for headings.
- Two weights, 400 and 500. A third (600) for rare emphasis. Hierarchy comes from size and color.
- Body is 400. Headings are 500. A 400 heading is only for display text of 56px or more, and the result must be checked by eye, because sans-serif faces at 400 look thin.
- Letter spacing 0 below 20px. Tight tracking (-0.01 to -0.03em) only on large display text.
- Tabular figures for any number that is compared or aligned.
- Use `clamp()` for fluid headlines. Load at most two families, with `font-display: swap`.

## Shape and depth

Radius scale: 4, 8, 12, 16, 24, full. Shape dial 1 favors 2 to 6, dial 5 favors 12 to 24.

- Nested radius: inner equals outer minus the padding between them.
- Same role, same radius. Buttons, inputs and selects share one.
- Elevation has three levels: flat, raised, floating. Shadows are neutral, soft and small.

## Motion

- One easing curve for the product, for example `cubic-bezier(0.22, 1, 0.36, 1)`.
- Durations: 120 to 180ms feedback, 200 to 280ms menus and popovers, 300 to 450ms entrances.
- Animate only `transform`, `opacity`, `color`, `background-color`, `border-color`. Name them in `transition`.
- At most one entrance on load. Honor `prefers-reduced-motion`.

## Token file

```css
:root {
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px; --space-16: 64px;
  --radius-sm: 4px; --radius-md: 8px; --radius-lg: 12px; --radius-xl: 16px;
  --bg: #…; --surface: #…; --raised: #…; --border: color-mix(in srgb, var(--text) 10%, transparent);
  --text: #…; --text-2: #…; --text-3: #…; --accent: #…; --accent-ink: #…;
  --font-ui: …; --font-mono: …;
  --ease: cubic-bezier(0.22, 1, 0.36, 1); --dur-fast: 150ms; --dur-base: 240ms;
}
```

In a Tailwind, theme or component-library project, put the same tokens in that system's own config instead of a new file.

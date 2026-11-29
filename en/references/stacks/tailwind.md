# Tailwind

## Tokens
- v4: define tokens in CSS with `@theme { --color-*: ...; --spacing: ...; --radius-*: ...; --font-*: ... }`. v3: `theme.extend` in `tailwind.config`.
- Replace the default palette names in use with the direction's roles (`bg`, `surface`, `text`, `accent`), or map them as semantic CSS variables so light and dark themes switch variables, not classes.
- Keep the spacing scale on the 4px base. Delete or avoid steps the design does not use.

## Writing classes
- No arbitrary values (`mt-[13px]`, `w-[347px]`, `bg-[#7c3aed]`) when a token exists. Add the token instead.
- Group classes in a consistent order: layout, box, type, color, state, responsive.
- Repeated class strings become a component or a `cva` variant, not copy-paste.
- Use `focus-visible:` rings, `motion-reduce:` variants, `tabular-nums`, `text-balance`, and `transition-colors` (never `transition-all`).
- Dark mode: pick one strategy (`class` or `media`) and use it everywhere.

## Slop to watch for
- `bg-gradient-to-r from-purple-500 to-pink-500`, `bg-clip-text text-transparent`, `shadow-purple-500/50`, `animate-pulse`, `hover:scale-105`, `rounded-full` on every element, `font-extrabold`, `tracking-widest uppercase` on labels, default `indigo` or `violet` as the accent.

## Checks
`verify.mjs` reads Tailwind classes for gradients, glows, loops, hover scale, weights, uppercase tracking and off-scale arbitrary values.

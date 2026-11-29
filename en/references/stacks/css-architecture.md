# CSS architecture

Use the project's method. For a lone HTML file, use modern plain CSS.

## Plain, modern CSS
- Tokens as custom properties on `:root`, with a `[data-theme="dark"]` block or `prefers-color-scheme`. Use `color-mix()` for hairlines and hover steps, `clamp()` for fluid type and spacing, `aspect-ratio`, `gap`, `grid`, `:focus-visible`, `:has()`, container queries and `@layer` for order.
- Reset small: `box-sizing: border-box`, margin reset, `img { max-width: 100%; display: block }`, `font: inherit` on form controls.
- Mobile first: base styles for narrow screens, `min-width` queries to add layout.
- `color-scheme: light dark` and `text-wrap: balance` on headings are cheap improvements.

## By method
| Method | How to apply the system |
| --- | --- |
| **CSS Modules** | Each component has a `.module.css` that reads `var(--token)`. Class names describe role (`.card`, `.title`), not look. |
| **Sass and SCSS** | Keep tokens as CSS custom properties. Use Sass only for maps, mixins and loops. Do not nest deeper than three levels. |
| **BEM** | `.block__element--modifier`, flat selectors, no IDs. Modifiers for variants and state. |
| **ITCSS and CUBE CSS** | Order from settings and tokens, to elements, to objects, to components, to utilities. Composition and blocks first, exceptions through data attributes. |
| **styled-components and Emotion** | Read tokens through the theme object or CSS variables. Avoid dynamic styles that regenerate classes on every render. |
| **vanilla-extract, Panda, StyleX** | Define tokens in the typed theme contract, generate the variables, use recipes for variants. |
| **PostCSS and Lightning CSS** | Keep source in standard CSS and let the tool handle nesting, prefixes and minifying. |

## Slop to watch for
- Specificity wars and `!important`, IDs in selectors, magic numbers, a 3,000-line stylesheet with duplicated blocks, desktop-first overrides stacked at every width, `px` font sizes that ignore user settings.

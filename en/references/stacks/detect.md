# Detect the stack

Build in the project's own stack. Never add a framework, a CSS library or a dependency without asking. Detect first, then read only the matching file below, once.

| Signal | Stack | Read |
| --- | --- | --- |
| `tailwind.config.*`, `@import "tailwindcss"`, `@theme` | Tailwind v3 or v4 | `tailwind.md` |
| `next`, `react`, `remix`, `react-router` in `package.json`, `.jsx` or `.tsx` files | React family | `react-next.md` |
| `vue`, `nuxt`, `.vue` files | Vue or Nuxt | `vue-nuxt.md` |
| `svelte`, `@sveltejs/kit`, `.svelte` files | Svelte or SvelteKit | `svelte-kit.md` |
| `astro`, `.astro` files | Astro | `astro.md` |
| `@angular/core`, `angular.json` | Angular | `angular.md` |
| `solid-js`, `@builder.io/qwik`, `lit`, custom elements | Solid, Qwik, Lit | `solid-qwik-lit.md` |
| `components.json`, `@radix-ui/*`, `@mui/*`, `@chakra-ui/*`, `@mantine/*`, `antd`, `bootstrap`, `daisyui`, `@headlessui/*` | Component library | `component-libraries.md` |
| `*.module.css`, `.scss`, `styled-components`, `@emotion/*`, `vanilla-extract`, plain CSS | CSS architecture | `css-architecture.md` |
| `.erb`, `.blade.php`, Django or Jinja templates, `.liquid`, `htmx`, `alpine`, `theme.json` | Server-rendered or CMS | `server-rendered.md` |
| none of the above, a lone `.html` file | Plain HTML and CSS | `css-architecture.md` |

Several can apply at once, for example Next.js with Tailwind and shadcn/ui. Read each matching file, and follow this order of authority: the project's existing conventions, then the library's own theming API, then this skill's values.

## Where the tokens go

Put the tokens in the place the stack already uses for them, and read `tokens-formats.md` when you need the exact format. Never create a second token system beside an existing one.

## Do not

- Do not rewrite a project to a different stack or styling method.
- Do not replace a component library's components with hand-built ones. Theme them.
- Do not leave a library's default look in place when the direction says otherwise: default blues, default radii and default shadows are a sign of unstyled output.
- Do not add a dependency for something the platform already does (animation, icons as inline SVG, a container query).

# Astro

## Structure
- `.astro` components render to static HTML with scoped `<style>`. Layouts in `src/layouts`, primitives in `src/components`, pages in `src/pages`.
- Tokens are CSS custom properties in a global stylesheet imported by the base layout. Scoped styles read them with `var(--token)`. Use `<style is:global>` only for the token file and resets.
- Add interactivity only where needed, as islands (`client:visible`, `client:idle`), and prefer a few lines of plain script or CSS over a framework island for a menu or a toggle.

## Content and images
- Use `astro:assets` (`<Image>`) for responsive, dimensioned, lazy images with `alt`. Content collections give the plausible real content that the copy rules ask for.
- Fonts: the Fonts API or a self-hosted `@font-face` with `font-display: swap`.

## Framework islands
- When a React, Vue or Svelte island exists, follow that framework's file for the island and keep the tokens shared through CSS variables so the island and the page match.

## Slop to watch for
- Hydrating the whole page with `client:load`, a framework island for static content, duplicated token values in several scoped blocks.

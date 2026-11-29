# Svelte and SvelteKit

## Structure
- Components are `.svelte` files with markup, script and a scoped `<style>`. Build primitives in `src/lib/components`, compose routes in `src/routes`.
- Tokens are CSS custom properties in a global stylesheet imported in the root `+layout.svelte`. Scoped styles use `var(--token)`. Use `:global()` only for the token file and resets.
- Use `class:name={cond}` and `style:--x={value}` to pass state to CSS, instead of building class strings.

## SvelteKit
- Load fonts with a `<link>` in `app.html` or a self-hosted `@font-face`, and set `lang` and the theme attribute in `app.html` to avoid a flash.
- Loading, empty and error states: `{#await}`, `{#if}`/`{:else}`, `+error.svelte`, and `navigating` from `$app/stores` for pending UI.
- Transitions: `transition:fade`, `fly` with small distances and the project's easing. Avoid the bouncy easings.

## Accessibility
- Svelte's compiler warns about a11y problems (missing `alt`, clickable non-interactive elements, missing labels). Treat those warnings as defects, not noise. Use `<button>`, `<a>` and `<dialog>`.

## Slop to watch for
- Hard-coded colors repeated inside every component's `<style>`, `on:click` on a `div`, emoji used as icons, a transition on every element.

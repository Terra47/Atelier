# Vue and Nuxt

## Structure
- Single-file components with `<script setup>`, a template and `<style scoped>`. Primitives first, then screens, in `components/` (Nuxt auto-imports them).
- Tokens live in CSS custom properties in a global stylesheet (`assets/css/tokens.css` imported from `nuxt.config` or `main.ts`). Scoped styles read `var(--token)`.
- Use `v-bind()` in CSS only for values that must come from state. Everything else is a token.
- To style a child component's internals use `:deep()` sparingly. Prefer props, slots or CSS variables.

## Nuxt
- Fonts through `@nuxtjs/google-fonts` or `@nuxt/fonts`, images through `@nuxt/image` with dimensions and `alt`.
- Theme: `@nuxtjs/color-mode` handles the attribute before paint. Nuxt UI themes through `app.config.ts`, so set the direction's colors and radius there instead of overriding classes.
- Loading and error states: `<NuxtLoadingIndicator>`, `error.vue`, and `status` from `useFetch` for pending and error UI.

## Accessibility and states
- Use `<button>` and `<NuxtLink>`, never a clickable `div`. Bind `aria-*` attributes explicitly. Use `<Teleport>` for modals, trap focus, restore it on close. Use `<Transition>` with named classes that animate opacity and transform only.

## Slop to watch for
- Dozens of one-off scoped values, `!important` to beat a library, `:style` objects with hard-coded colors, unlabelled icon buttons.

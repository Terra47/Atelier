# Solid, Qwik and Lit (web components)

## Solid and SolidStart
- JSX like React, with `class` instead of `className` and fine-grained reactivity. Components run once, so read signals inside JSX or effects, not at the top level of the component.
- Style with the project's method (CSS Modules, Tailwind, vanilla-extract). Tokens stay in CSS custom properties.
- Use `<Show>`, `<For>`, `<Suspense>` and `<ErrorBoundary>` for empty, loading and error states.

## Qwik and Qwik City
- Components are resumable, so avoid work at load time. Styles with `useStylesScoped$` or the project's CSS method. Keep tokens in a global stylesheet.
- Use `routeLoader$` data and `<Resource>` or `useTask$` states for loading and error UI. Keep images dimensioned with `alt`.

## Lit and native web components
- Shadow DOM isolates styles, but CSS custom properties pass through. Define the tokens on `:root` and read them in each component's `static styles` with `var(--token)`.
- Expose styling hooks on purpose with `::part()` and documented custom properties, and use `<slot>` for content.
- Form-associated custom elements need labels, `ElementInternals` and focus handling. Prefer native elements inside the shadow root.

## Slop to watch for
- Hard-coded colors in each component's styles, `div` buttons, no focus ring inside shadow roots (`:focus-visible` still has to be written there), animations that never stop.

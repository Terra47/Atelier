# React, Next.js, Remix and Vite React

## Structure
- One component per file, named for its role. Build the primitives first (Button, Input, Card, Badge, Stack), then compose screens. Props express variants (`variant`, `size`), not one-off class strings.
- Keep tokens in CSS custom properties (`:root` and a `[data-theme]` selector), read by whatever styling method the project uses. Do not duplicate token values in JS unless a chart or canvas needs them.
- Match the existing styling method: CSS Modules, Tailwind, styled-components, Emotion, vanilla-extract or plain CSS.

## Next.js
- App Router: server components cannot use hooks or browser APIs. Put interactivity (menus, modals, theme toggle) in small `"use client"` components and keep pages on the server.
- Use `next/font` for fonts (no layout shift, self-hosted) and `next/image` with real `width`, `height` and `alt`.
- Theme switching: set the theme attribute before paint to avoid a flash, for example with an inline script in the root layout.
- Loading and error states have their own files (`loading.tsx`, `error.tsx`, `not-found.tsx`). Use them for the empty, loading and error states the skill requires.

## Remix and React Router
- Use route-level `ErrorBoundary` and pending UI from navigation state for the same states.

## Accessibility and states
- Use native elements. A `div` with `onClick` is a defect. Manage focus on route change and modal open and close. Prefer `dialog` or a tested primitive for modals and menus.
- Forms: controlled or uncontrolled, but with labels, `aria-describedby` for errors and a pending state on submit.

## Slop to watch for
- Inline `style={{...}}` full of hard-coded values, a `useEffect` animation loop, emoji in JSX text, a `Button` that has no hover or focus state, one giant `App.tsx`.

# Accessibility

The last gate before reporting. Aim for WCAG 2.2 AA. These checks cost little and catch the defects that matter most.

## Structure

- Use native elements: `button` for actions, `a` for navigation, `label` for fields, `nav`, `main`, `header`, `footer`, `section` with a heading.
- One `h1` per page, headings in order, no skipped levels for style. Style headings with classes.
- Set `lang` on `html`. Set a page `title`.
- Provide a skip link to the main content on pages with a long header.

## Keyboard and focus

- Every interactive element is reachable and operable by keyboard in a logical order.
- A visible focus indicator on every element, with 3 to 1 contrast against its surroundings. Use `:focus-visible`, never `outline: none` without a replacement.
- Modals trap focus and restore it. Menus close on Escape.
- Targets are at least 24px, and 44px on touch layouts.

## Color and contrast

- Text 4.5 to 1, large text and meaningful UI parts 3 to 1. Check muted text, placeholder text and text on the accent.
- Color is never the only signal. Errors, status and chart series also use text, icon or shape.
- Both themes pass the same checks.

## Images and media

- Meaningful images have an `alt` that says what is shown. Decorative ones have `alt=""`.
- Icon-only buttons have an accessible name (`aria-label`).
- No autoplay with sound. Video has controls, and a transcript or captions when it carries information.

## Motion

- Respect `prefers-reduced-motion`: remove movement, keep fades.
- Nothing flashes more than three times per second.
- No looping animation that cannot be paused.

## Forms

- Every field has a programmatically associated label.
- Errors are announced (`aria-live` or focus moved to the summary) and linked with `aria-describedby`.
- Required fields are marked in text, not only with color.

## Responsive and zoom

- Content reflows at 320px wide and at 200 percent zoom without horizontal scroll.
- Do not disable zoom in the viewport meta tag.
- Text can grow: use `rem`, not fixed heights on text containers.

## Quick gate

Before reporting: tab through the page, check one contrast pair per text role, view at 390px and at 200 percent zoom, and run `scripts/verify.mjs`. List anything not checked.

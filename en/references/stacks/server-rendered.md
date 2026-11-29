# Server-rendered apps and CMS themes

The page is built on the server. Keep the markup semantic and the styling in the project's own assets, and add behavior with the smallest tool the project already uses.

| Stack | Where the design goes |
| --- | --- |
| **Rails (ERB, ViewComponent)** | Tokens in the main stylesheet served by Propshaft or Sprockets, or by the project's CSS bundler. Repeated markup becomes a partial or a ViewComponent. |
| **Django and Jinja** | Tokens in a static CSS file loaded in `base.html`. Use template inheritance for layout and `{% include %}` for components. Form widgets get classes through the form class or a template override. |
| **Laravel Blade** | Blade components (`<x-button>`) for primitives, tokens in the Vite-built CSS. Livewire and Alpine add state without changing the markup rules. |
| **Phoenix (HEEx)** | Function components for primitives, tokens in the app CSS. |
| **htmx and Alpine** | Progressive enhancement. Every `hx-*` action works as a normal link or form first, and swapped fragments keep focus and show a loading indicator (`htmx-indicator`). |
| **Shopify Liquid** | Tokens in theme CSS driven by `settings_schema.json`, so merchants can change colors and fonts. Use sections and blocks and keep schema settings few and meaningful. |
| **WordPress block themes** | Tokens in `theme.json` (`settings.color.palette`, `typography.fontSizes`, `spacing.spacingSizes`, `styles`). Style blocks through `theme.json` first, then CSS. |
| **WordPress classic themes** | Tokens in `style.css` custom properties, template parts for repeated blocks. |

## Rules
- Respect template escaping and the framework's form and CSRF helpers. Never inline user data into styles.
- Forms keep the framework's validation messages. Style them, do not replace them with fake client-only checks.
- Pagination, empty and error pages (404, 500) are part of the design. Style them.
- Email templates and PDFs are separate: tables, inline styles and system fonts.

## Slop to watch for
- Inline styles in templates, the framework's default form look, unstyled error pages, duplicated markup instead of partials.

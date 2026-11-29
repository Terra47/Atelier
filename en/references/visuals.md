# Visuals

For the source ladder, art briefs, drawing in code and text over images, read `imagery.md` too.

A visual earns its place by showing something true about the product. Decoration that says nothing is removed.

## Decide

1. Does this screen need a visual? App screens, settings and tables almost never do. Landing heroes and empty states usually do.
2. What does it show? Say it in one plain sentence. If you cannot, it is not ready.
3. Can it be built in code? A product preview, a chart or an object made of HTML, CSS and SVG stays sharp, themed and light. Prefer it.

## Order of preference

1. **The product itself.** A believable preview of the main screen, one key card or the result the product produces, with plausible data. Show one moment that proves the headline, not the whole app.
2. **Real material from the user.** Photos, screenshots, logos, avatars supplied by the user or already in the project.
3. **Code-drawn graphics.** SVG illustration, charts, diagrams, patterns in the palette.
4. **Generated or stock imagery**, only when it shows something specific and true, and only with the user's approval of the prompt and cost.

## What to avoid

- Glossy 3D blobs, orbs, nebulas, liquid chrome, floating cubes, glowing grids.
- Robots, glowing brains, circuit lines and holograms for anything AI.
- Stock photos of people pointing at laptops.
- A visual on every section. One visual where it helps is enough.
- Fake UI, fake logos or text baked into an image.

## Placing a visual

- It uses the palette, so it belongs to the page. Edges blend into the background with a mask or a matching color, never a hard rectangle in a different black.
- Fixed width and height or `aspect-ratio`, so nothing shifts while loading.
- WebP or AVIF at twice the display size, `loading="lazy"` below the fold, high priority for the hero, a real `alt`.
- Static, or one slow subtle motion. No parallax.
- Everything inside one visual tells one story: the same names, amounts and dates.

## Icons and marks

- One icon set. Lucide, Phosphor or Tabler are good defaults when the project has none.
- The logo is the product name in the interface family plus a simple flat mark if one exists. No gradient wordmark, no sparkle tile.
- Illustrations, if used, share one style, one stroke and the palette.

## Empty slots

When a visual is needed and cannot be made, leave a plain surface of the exact size and radius with no text inside, and put the prompt and file name in the report. Nothing unfinished should ship by accident.

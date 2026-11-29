# Imagery policy

Where pictures come from, how to ask for them, how to draw what you cannot get, and how to put text on them. It extends `visuals.md`.

## 1. The source ladder

Take the first rung that is available, and say which one you used.

1. **The user's own material.** Photos, product shots, screenshots, illustrations, a logo. Ask for them at intake (the imagery question). Use them as given and do not restyle them beyond crop, mask and tone.
2. **Licensed stock the user approves.** Name the source, the license and the exact files. Mark them as sample in the report. Do not hotlink in a shipped page: download, optimize and host them. Never use an image whose license you cannot confirm.
3. **An image tool the user has connected.** Show the prompt, the model and the size and ask before generating, because it can cost money. Run once, judge it against the idea, change the prompt instead of rerolling, and save the result in the project.
4. **Drawn in code.** Inline SVG and CSS. This is the default when nothing else is in hand. See section 3.
5. **Type and layout only.** A strong headline, a number or an object made of HTML. Often better than a weak image.
6. **A labeled empty slot.** A plain surface of the exact size and radius with no text inside, and an art brief in the report. Nothing unfinished may ship by accident.

## 2. The art brief

When an image is missing or must be made, write the brief so anyone, or a tool, can deliver it.

```
Slot:        <where it goes, its size and aspect ratio, the display size and 2x>
Idea:        <one plain sentence: what it shows and why it belongs to this product>
Subject:     <one thing, concrete and physical>
Setting:     <kept simple>
Light:       <direction and quality, matched to the palette>
Palette:     <the page colors, and the exact background color if the edges must blend>
Composition: <where the subject sits and where the calm area is for text; keep the bottom fifth calm if a sheet overlaps it>
Style:       <one family: cinematic photo, soft 3D, editorial illustration, painted, line art>
Exclude:     <no text, no letters, no logos, no UI, no watermark, no purple-blue glossy abstractions>
Use:         <the alt text, the file name, the format>
```

## 3. Drawing in code

Reach for these before you give up on a visual. Keep one stroke weight, flat shapes and the page palette. Hue-to-hue gradients, glows and glass are out. A single-hue tint ramp is fine.

| Technique | Good for | Notes |
| --- | --- | --- |
| **Layered landscapes** | Travel, outdoors, wellness | Three to five ridge or wave paths in tints of one hue, a sun or moon as a circle, text on the sky |
| **Contours and maps** | Travel, logistics, places | Nested organic paths, one dotted route, one marked point |
| **Seals, stamps, badges** | Heritage, passports, craft | Concentric rings, `textPath` for circular text, a central glyph, crop by the edge on purpose and keep the text complete |
| **Objects** | Local business, product pages | One object built from basic shapes (an oven arch with flame shapes, a cup, a key) |
| **Product previews** | Software | A real-looking screen in HTML and CSS with plausible data, labeled as sample |
| **Data art** | Tools with data | A strip of uptime bars, a sparkline used as an ornament once, a ledger drawn as a table |
| **Patterns** | Backgrounds, dividers | Dots, ruled lines, grids in a tint of the surface, never louder than the content |
| **Type as image** | Editorial, raw | Oversized letters, numbers or a quote set as the visual |
| **Texture** | Warmth | Grain and paper made in CSS or an SVG filter, not by asking a model for grain |

Check the drawing at the largest and the smallest size, with the text on it, in both themes. A clumsy drawing is worse than none: fall back to a simpler shape.

## 4. Text over images

- The text sits on a calm area of the image, planned in the brief or in the drawing. Do not fight a busy area with a heavy overlay.
- If an overlay is needed, use a neutral scrim that fades to the page color, never a hue-to-hue gradient.
- Measure the contrast against the area behind the text at the smallest and busiest spot. Text needs 4.5 to 1, large text 3 to 1. Check at 390 and at 1440, because the crop changes.
- Do not set text on a boundary between two tones. Move it or move the shape.
- Keep the text real. Never bake words, buttons or UI into the image.

## 5. Crops and treatment

- Art direction per breakpoint: `<picture>` with different crops, or `object-position` that keeps the subject in frame on a phone.
- Unify a set of images with one treatment: the same crop ratio, the same tone, one duotone or one level of contrast. A mixed set looks like stock.
- Blend the edges into the page with a mask or a matching color, never a hard rectangle in a different black.

## 6. Delivery

- Format: AVIF or WebP at twice the display size, with a fallback when the audience needs one.
- Fixed `width` and `height` or `aspect-ratio`, so nothing shifts. Hero image: high priority, `fetchpriority="high"`, never lazy. Below the fold: `loading="lazy"`.
- A solid color or a tiny blurred placeholder while it loads.
- `alt` says what is shown and why it matters, or is empty for decoration. Icons that carry meaning have an accessible name.
- Under 200 KB for most images, under 400 KB for a hero. Strip metadata.

## 7. What to say in the report

Name the source of every image, the license when it is stock, the slots left empty and the art brief for each, and which drawings are original. Say what you could not check, such as contrast over an image at every crop.

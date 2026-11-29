# Methods

Established design frameworks and laws, and the exact decision each one drives in Atelier. Use them to justify a choice or to find a problem. Do not name-drop them in the interface.

## Structure and naming
- **Atomic Design:** atoms (button, input), molecules (search field), organisms (header, pricing table), templates, pages. Use it to order the build and to name components.
- **Design tokens in three tiers:** primitive, semantic, component. See `stacks/tokens-formats.md`.
- **Jobs to be done:** the brief's "job of the screen" comes from what the person is trying to get done, not from the feature list.

## Perception and layout
- **Gestalt:** proximity (group by distance), similarity (same role, same look), common region (a card groups its content), continuity and alignment (shared edges), figure and ground (the focal point stands out). This is why space inside a group is smaller than space between groups.
- **Visual hierarchy:** size, weight, color, space and position, in that order of strength. A screen has one first read, one second read and one third.
- **Reading patterns:** F-pattern for text-heavy pages, Z-pattern for sparse pages. Put the headline and the action on the path.
- **Von Restorff (isolation) effect:** the one different element is remembered. This is why there is one accent and one primary action.
- **Grids and scales:** 4 or 8 point spacing grid, a modular type scale, a 12 column layout grid, the 60-30-10 color proportion (neutral, secondary, accent).

## Behavior
- **Fitts's law:** bigger and nearer targets are faster to hit. Touch targets of 44px, primary actions where the pointer or thumb already is.
- **Hick's law:** more choices take longer. One primary action, short menus, few plans.
- **Miller's chunking:** group long lists into chunks of about five to nine.
- **Jakob's law:** people expect your site to work like the others they use. Keep conventions for navigation, forms, carts and icons.
- **Doherty threshold:** feedback within about 400ms feels instant. Show pending states and skeletons after that.
- **Nielsen's heuristics:** visibility of system status (loading, saved, error), match with the real world (plain words), user control (undo, cancel), consistency, error prevention (validation, confirmation), recognition over recall, flexibility, minimal design, help with recovery (clear error messages), help and documentation. These produce the "states every view needs" list.

## Quality bars
- **WCAG 2.2 AA:** the accessibility gate in `accessibility.md`. APCA contrast is a useful second opinion on large type, never a replacement for the 4.5 to 1 check.
- **Core Web Vitals:** LCP under 2.5s, INP under 200ms, CLS under 0.1. Reserve space for images and fonts, keep the hero image high priority, avoid layout shift.
- **Platform guidelines:** Material for Android and Material-based web apps, Apple's Human Interface Guidelines for Apple platforms, Fluent for Windows. Follow the one the product lives in.

## CSS organization
BEM, ITCSS and CUBE CSS are in `stacks/css-architecture.md`.

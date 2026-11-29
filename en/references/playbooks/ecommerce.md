# Playbook: stores, catalogs, product pages and checkout

For a screen whose job is to help a person find, judge and buy a product.

## Job and what to measure
Help the person be sure. Judge each screen by whether it answers the questions the buyer has next (what is it, what does it cost, will it fit, when does it arrive, what if it is wrong) and whether the path to pay is short.

## Anatomy by screen
**Home or category**
1. A clear entry: the categories or the offer, not a slider.
2. Product grid: image, name, price, one signal (rating, color count, stock).
3. Filters and sorting, visible on desktop and in a sheet on phones, with the active filters shown as removable chips.

**Product page**
1. Gallery: the first image shows the product plain. Show scale, detail and use. A zoom that works on touch.
2. Name, price, availability and delivery estimate near the action.
3. Variant choice (size, color) as visible options, with unavailable ones marked and a way to be notified.
4. One primary action: add to cart. On phones it is sticky.
5. The facts: materials, dimensions, what is included, care, in a scannable list.
6. Trust: returns, shipping cost and time, payment methods, real reviews with their source.
7. Related items, last.

**Cart**
Items with quantity and remove, the price breakdown with shipping and tax as early as known, a clear primary action, guest checkout.

**Checkout**
As few steps as the law and logistics allow. Address with autocomplete, shipping options with cost and date, payment, a review that matches what the person chose. The total never changes at the last step without a reason shown.

## Patterns
| Pattern | When |
| --- | --- |
| **Image-led grid** | Fashion, home, objects. The product photo is the design |
| **Specification-led list** | Technical goods. Compare on the attributes that matter |
| **Single-product page** | One hero product. The page is a long product story ending in the action |
| **Editorial commerce** | A brand with a voice. Stories and products interleaved |

## Copy
Names say what the thing is. Prices show currency, tax status and unit price when it matters. Availability says when, not just "in stock". Return and shipping lines are specific. Errors on out-of-stock offer an alternative.

## States
Out of stock, low stock, loading skeletons with the final grid, no results (suggest what to relax), failed payment (what happened and what to try), empty cart, saved items, address validation.

## Frequent mistakes
Auto-playing carousels; a price shown late or changed at the end; hidden shipping cost; filters that reset on back; unlabeled color swatches; mandatory account before paying; tiny tap targets on size selectors; stock photos of the wrong product; a sticky promo bar over the action; reviews with no source.

## Checks for this domain
- Price, availability and the add-to-cart action are visible together at 390.
- Image dimensions are fixed, the hero image has high priority, the rest load lazily.
- The cart total matches at every step.
- Selectors have 44 px targets and a visible selected state that is not color alone.

## Needed from the user
Products with real names, prices, variants and images, the shipping and returns policy, the payment methods, tax rules, and what a review is based on. Do not invent reviews, ratings or stock.

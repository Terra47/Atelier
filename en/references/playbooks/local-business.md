# Playbook: local businesses (restaurants, clinics, shops, services)

For a site whose job is to tell a nearby person, in seconds, whether to come and how.

## Job and what to measure
Answer the four questions of someone deciding on a phone: what is it, is it open, where is it, how do I order or book. Judge the site by: those four answers are visible in the first screen, and the contact actions work with one tap.

## Anatomy
1. **Hero:** the name, one line about what makes the place this place, the open or closed status, the main action (call, message, book, order).
2. **The offer:** the menu, the services or the products, with real prices when they are known.
3. **Hours and place:** a table of hours, the address, a map link, how to arrive.
4. **How to order or book:** the real channels, in the order the business prefers.
5. **The story:** two or three honest lines about the place. Optional.
6. **Footer:** contact, social links, legal.

On a phone, a sticky bar holds the two actions people use most (call and message or directions).

## Patterns
| Pattern | When |
| --- | --- |
| **Status-first hero** | The visitor wants to know "open now?" A state that changes with the clock |
| **Menu page** | Restaurants. Sections, prices, dietary marks, a downloadable version only as an extra |
| **Service list with booking** | Clinics, salons, repairs. Each service with duration and price, a booking action |
| **Single object story** | A place with one defining thing (the wood oven, the roastery). The drawing or photo of it is the moment |
| **Map and hours block** | Always. Not hidden three clicks deep |

## Copy
Specific and warm. Say the street, the days, the numbers. "Terça a domingo, 18h às 23h30". Avoid "the best in town". Say how to order the way a person at the counter would.

## Components and states
Open or closed status (with a default when scripts are off), hours table that marks today, call and message buttons with real links (`tel:`, `https://wa.me/`), map link with the address, menu sections with anchors, booking form with a success message, holiday or special-hours banner, language marks when the audience is mixed.

## Frequent mistakes
Hours and phone as an image; a PDF menu as the only menu; auto-playing video; a stock photo of a different kind of place; the map embedded and slow; the address missing; the whole site inside a slider; copy about "passion" and nothing about the offer; invented reviews; no mobile call button.

## Checks for this domain
- The phone number, address and hours are real text, not images.
- Call, message and directions links work on a phone.
- The open or closed status uses the correct time zone and a no-script fallback.
- The page loads fast on a slow connection, with a drawn or small image as the main visual.

## Needed from the user
The real hours, address, phone and messaging numbers, the offer with prices, the booking or ordering method, any special rules (no delivery apps, cash only), and images only if they exist. Leave visible placeholders for anything missing. Never invent a fact.

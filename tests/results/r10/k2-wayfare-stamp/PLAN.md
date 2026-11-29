# Approved plan: Wayfare sign-up (Studio depth). Chosen concept: C, First Stamp

The user has chosen concept C and approved this plan. Build it.

## Thinking lines
1. Job. A commuter aged 25 to 40, on a phone with one thumb, needs to get into a Wayfare account in as few taps as possible, so they can start planning a trip before the stop comes.
2. Minimum. Needed now: the wordmark, Apple, Google and email entry, email and password (email path only, one password field, no confirm), the terms as one small line, "Have an account? Log in". Can wait: full name (asked at first booking), country (from the device), newsletter (never on this screen), language (follows the device), "Skip" (kept as a quiet link, "Look around first"). Can go: the phone field and the Phone button, confirm password, the long password rules (one line shown on focus), the OR divider.
3. Moment. One large passport-style stamp drawn in inline SVG, cropped by the top-right edge, in a pale sand tone on a flat teal field. The wordmark sits on its calm area top-left, the headline on the flat teal field below it, left-aligned, white. A sheet overlaps the lower edge of the image.
4. Line. "Get your first stamp." Buttons: "Continue with Apple", "Continue with Google", "Continue with email".
5. World. The passport, the ink pad, the field journal.
6. Structure. One screen, two states. State 1: the stamp field with the sheet and the three choices. State 2: after "Continue with email", the same sheet shows two fields and one button. Then the legal line and the quiet links.

## Concept C, First Stamp
One large stamp (rings, circular text "WAYFARE · DEPARTURES ·" on a path, a compass rose in the centre) in a pale sand tone on flat teal, cropped by the edge. It settles once on load with a 400 ms turn and does not loop. Risk: it can suggest a stamp-collecting feature that does not exist or look like a kitsch badge. It must read as ink and paper, with no points, badges or gamification wording anywhere. Fallback: concept A (layered ridges at dawn) on the same tokens.

## Plan
1 Brief: L3, ambition 3, studio depth. Kept: the job, the name Wayfare, teal #0f766e, Fraunces for headlines, Figtree for the interface, Apple, Google and email. Assumed: email is the filled teal primary, Apple and Google are quiet outlines; the password rule is 8 characters or more; name, phone, country and newsletter move to later screens; guest browsing stays as a quiet link; the stamp is decoration only.
2 Audit: not run. Read from the file: 7 fields, 2 checkboxes, 3 social buttons, 3 links, text at 8 to 11 px, an uppercase tracked button, brand-colored social buttons, a gradient banner, no focus states, no error or loading states.
3 Concept: C. Rejected: A (safe, generic, the fallback) and B (a route over a contour map: costly drawing, a busy map).
4 Flow: State 1: stamp field, wordmark, headline, sub "Pick a way in. We'll sort the rest later." Sheet with three buttons and the legal line. State 2: "Continue with email" opens email and password fields and a "Create account" button in the same sheet. Footer: "Have an account? Log in" and "Look around first".
5 Style: Illustrated leading, Editorial supporting. Flat teal field #0f766e, shades of the same hue for the stamp detail, a sand tone for the stamp ink, a warm paper sheet, tinted-ink text. One accent (teal), used only on the primary action. Sheet top radius 28 px, buttons 16 px, generous spacing. Signature detail: the stamp.
6 Stack: plain HTML and CSS in one file, tokens as custom properties. The email disclosure uses native details, no script. Fraunces and Figtree from one Google Fonts link with system fallbacks. Methods: Hick's law (three choices), Fitts's law (choices in the thumb zone, 56 px targets), Von Restorff effect (one emphasized action, Apple and Google neutral), Nielsen's heuristics (status and error prevention).
7 Tokens: --teal-600 #0f766e, --teal-800 (deeper, same hue), --sand-200 (stamp), --paper, --ink, --ink-muted, --line (10 percent of ink), --danger. Space 4, 8, 12, 16, 24, 32, 48, 64. Radius 12, 16, 28. Type 13, 15, 17, 22, 40 (Fraunces 600 for the headline, Figtree 400 and 600). One easing curve. Durations 200 ms and 400 ms.
8 Components: primary button, quiet button (Apple, Google), text field, disclosure, inline error, legal line, text link. States: default, hover, focus-visible, active, disabled and loading for buttons; default, focus, filled and error for fields; open and closed for the disclosure.
9 Imagery: inline SVG only. The stamp (rings, textPath, compass centre) is decorative and aria-hidden. Apple and Google glyphs are monochrome inline SVG with visible text labels. No photos.
10 Copy: assured, adventurous, calm. Short sentences, no hype, no exclamation marks, no invented claims. Errors: "That email doesn't look right. Check for typos." and "Use at least 8 characters." Loading text: "Creating your account". Terms line: "By continuing you agree to the Terms and Privacy Policy." Field labels without asterisks: "Email" with the placeholder "you@email.com", and the password placeholder "At least 8 characters".
11 Build: structure and spacing, color, type, components, states, copy, the stamp SVG, the single settle motion.
12 Verify: verify.mjs, renders at 1440, 768, 390 and 320, check the headline stays on the calm area, the sheet does not cover it with the email state open, tap targets 56 px or more, contrast 4.5 to 1, keyboard focus order, reduced motion, the details toggle. At 1440 the column is centered, not stretched.
13 Risks: the stamp reads kitsch (fallback concept A); neutralized Google and Apple marks may need a brand-guideline check; implied-consent wording needs a legal check; the email state with the keyboard open can crowd the headline, so the sheet scrolls.
14 Cost: studio depth, one file.

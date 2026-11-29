# Playbook: sign-up, login, onboarding and forms

For any screen or flow whose job is to get a person in, or to collect information from them.

## Job and what to measure
Get the person to value with the least information asked. Judge it by: the number of inputs and decisions before value, the time to the first success, and what happens when something goes wrong.

## The reduction rule
For each input ask: is it needed to create this account now? If not, defer it to the moment it is needed (progressive profiling), infer it (locale, time zone), or drop it. A passport name is needed at booking, not at sign-up. A phone number is needed when there is something to text. Confirm-password becomes a show-password toggle.

## Anatomy of a sign-up
1. **The choices first:** the fastest ways in (Apple, Google, a passkey or a magic link) above the email form. One of them is emphasized, the rest are quiet.
2. **Email path:** email, password with a visible rule, a show toggle, one button.
3. **The line of consent:** one small sentence with real links.
4. **The way back:** "Have an account? Log in", and a way to look around first when the product allows it.

## Patterns
| Pattern | When |
| --- | --- |
| **Sheet over an image** | A brand with a strong visual world. The image carries the mood, the sheet carries the actions |
| **Single column of choices** | Consumer apps. Three equal buttons, one emphasized |
| **Split screen** | Desktop-first products. Form on one side, product proof on the other |
| **Stepper** | Onboarding that really needs several inputs. One question per screen, a visible progress, a way back |
| **Inline expansion** | Email opens in place instead of a new screen |

## Forms in general
- Label above the field, always visible. The placeholder shows an example, not the label.
- Field height 48, text 16 px so phones do not zoom. Set `type`, `autocomplete`, `inputmode` and `name`.
- Validate on blur, then live. Say what to do: "Use at least 8 characters". Never clear a field on error.
- Show password rules at the field, as a single line or a live checklist, not a paragraph.
- Required fields are the default. Mark the optional ones instead of the required ones.
- Third-party buttons follow the platform's guidelines. Neutral styling is a design choice that may need a brand check.
- A required consent checkbox, or consent by continuing, is a legal decision. Flag it, do not decide it.

## Copy
Sign-up headlines state a benefit or a point of view, not the form ("Get your first stamp", "Plan the trip before the stop"). Buttons say "Continue with X". Errors are specific and blame no one. Success confirms and shows what happens next.

## States
Default, focus, filled, error, valid, disabled and loading for fields and the button. Errors from the server (email taken, network down) have their own copy. Rate limits and lockouts explain how long to wait.

## Frequent mistakes
Six required fields before any value; social login placed last; the password rules three fields away from the password; a heading smaller than the banner; placeholder as label; an asterisk on every field; a "Skip" with no meaning; terms as plain text with no link; color-only error states; autofill blocked.

## Checks for this domain
- Count the inputs on the first screen and justify each one.
- Autofill and password managers work. Paste is allowed.
- The thumb zone holds the actions on a phone.
- Focus order follows reading order. Errors are announced and linked with `aria-describedby`.

## Needed from the user
Which inputs the backend truly requires, the password policy, the providers available, the legal text and links, and what happens after sign-up.

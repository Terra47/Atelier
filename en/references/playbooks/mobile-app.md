# Playbook: mobile app screens and mobile web apps

For screens designed for a phone first, native-feeling or in a browser.

## Job and what to measure
Let a person do one thing with one thumb, often interrupted, often outside. Judge it by: the primary action is in reach, the screen survives a bad connection and a distraction, and nothing needs two hands.

## Anatomy
1. **Safe areas:** respect the status bar, the notch and the home indicator. Content never sits under them.
2. **Header:** a title, at most one or two actions. Back is always where the platform expects it.
3. **Content:** a single column, a clear first read.
4. **Primary action:** in the thumb zone, at the bottom, 48 px or more, with a visible pressed state.
5. **Navigation:** a tab bar of 3 to 5 destinations with labels, or a stack with a clear back path. Not both competing.

## Patterns
| Pattern | When |
| --- | --- |
| **Bottom sheet** | Secondary tasks and choices without leaving the screen. A drag handle, a close action, a scrollable body |
| **Tab bar** | Peer destinations used often |
| **Stack and detail** | A list that opens an item |
| **Full-bleed hero with a sheet** | Onboarding and sign-up with a strong visual world |
| **Pull to refresh, swipe actions** | Lists. Always with a visible alternative |
| **Stepper** | A short task with a progress indicator |
| **Floating action** | One dominant creation action per screen, never two |

## Rules for thumbs
- Targets 44 by 44 points on iOS and 48 by 48 dp on Android, with spacing between them.
- Put destructive actions away from the primary one and ask to confirm or offer undo.
- Text at 16 px or more in inputs, body 15 to 17, nothing under 12. Support larger system fonts without clipping.
- Keyboards cover half the screen: the focused field scrolls into view and the action stays reachable.
- Gestures are shortcuts. Every gesture has a visible control.

## Platform conventions
Follow the platform the product lives in: Apple's Human Interface Guidelines for iOS, Material for Android. Use native controls where the stack allows (date pickers, share sheets, `inputmode`, `autocomplete`). A web app on a phone follows the conventions of the platform it is opened on, with viewport meta, safe-area insets and no hover-only features.

## Copy
Short. Buttons are verbs. Empty states say what to do. Permission requests explain the benefit before the system prompt appears and are asked at the moment they are needed.

## States
Offline and slow network (what is saved, what will sync), loading skeletons, empty, error with retry, pull-to-refresh in progress, permission denied (how to change it), first-run, long names and large fonts, landscape.

## Frequent mistakes
The main action at the top, out of reach; targets of 30 px; a tab bar with seven items; hover states that never show; modals that cannot be dismissed by the platform gesture; a keyboard that hides the field; text that does not scale; asking for every permission on launch; web content that scrolls horizontally.

## Checks for this domain
- Render at 390 by 844, 360 by 640 and 320 wide, with the keyboard open for forms.
- The primary action is reachable with one thumb.
- Safe areas are honored, and zoom is not disabled.
- Every gesture has a visible alternative.

## Needed from the user
The platform, the real flows and permissions, the brand files, and which native capabilities the app uses.

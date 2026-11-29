# Playbook: apps, dashboards and admin tools

For a screen people use repeatedly to monitor, decide or operate something.

## Job and what to measure
The person opens it with a question ("is anything wrong", "how did we do", "what needs me"). Judge it by: how fast the first question is answered, how fast the next action is reached, and how well the screen handles the unhappy states.

## Anatomy
1. **Shell:** sidebar or top navigation, a header with search and account, content area. The shell fills the viewport. Sidebar 240 to 280 wide, header 56 to 64 tall.
2. **The verdict:** the first read answers the opening question in a sentence or a number. A generated sentence from the data ("Two client sites are down, one is slow") beats a grid of equal stat cards.
3. **What needs attention:** the short list of items that need a decision, worst first, each with the next action.
4. **The main view:** one chart or table, clearly the largest data element.
5. **Supporting detail:** smaller, different in kind (a ranked list, a short table), never a second chart of the same size.
6. **Quiet chrome:** settings, plan and billing, help. Out of the way.

## Patterns
| Pattern | When |
| --- | --- |
| **Verdict then list** | Monitoring and operations. The page is quiet when all is well |
| **Overview then drill-down** | Analytics. A few key numbers, one main chart, links to detail |
| **Inbox** | Work that arrives (tickets, reviews, approvals). A list, a detail pane, keyboard moves between them |
| **Table-first** | Records (customers, invoices, orders). Filter bar, sortable columns, bulk actions, saved views |
| **Builder** | Editing something (a form, a flow, a page). Canvas, properties panel, undo |

## Data display
- Pick the type from the data: a trend is a line, a comparison is bars, a share is one stacked bar or a list, a goal is a progress bar.
- One accent per chart for what matters, the rest in neutral steps. Direct labels over a legend. Units on the axis. A muted grid.
- Numbers use tabular figures, one format per column, and a comparison that names its reference ("vs last month").
- Stat cards are a label, a figure and a change. No icons or sparklines to fill space.
- Tables: header quiet, numbers right-aligned, row height 40 to 48, sticky header, row hover, selected and focused rows distinct, a clear empty state.

## States are half of the design
Loading (a skeleton in the final layout), empty (why, and the next action), error (what failed, retry, the last known data with its age), partial, offline, no permission, long text and many rows. Design the all-clear state as carefully as the busy one.

## Components
Navigation with `aria-current`, filters and search, tables, charts, tabs, menus, modals with focus trap, toasts, forms, tooltips that add information, a command palette when power users are the audience.

## Frequent mistakes
Four equal stat cards with colored icon tiles; a chart with bars behind a line; rainbow series; a modal for everything; a settings page as a list of switches with no groups; dense text under 12 px; color as the only status signal; no keyboard path through the table; a dashboard that needs the owner to compute the answer.

## Checks for this domain
- The first read answers the opening question at 1440 and at 390.
- Status is shown with a word or shape as well as color.
- Every list and chart has loading, empty and error states.
- Keyboard: tab order, a visible focus ring, arrow keys in menus, Escape closes overlays.

## Needed from the user
What the person is trying to learn or do, the real fields and their meaning, the thresholds that make something "wrong", and which actions exist in the product. Do not invent actions the product lacks.

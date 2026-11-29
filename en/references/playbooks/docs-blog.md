# Playbook: documentation, blogs and knowledge bases

For a site whose job is to let people read, find and understand.

## Job and what to measure
Get the reader to the answer. Judge it by: how fast a reader finds the right page (search and navigation), how comfortable the reading is, and whether code and examples can be used as they are.

## Anatomy
**Documentation**
1. Top bar: product, version, search (focused by `/`), a link back to the product, a theme toggle.
2. Left navigation: sections by the reader's task (Start, Guides, Reference), the current page marked.
3. The page: title, a one-line summary, the content, previous and next.
4. Right rail: on this page (table of contents), edit link, last updated.

**Blog or knowledge base**
1. Index: a lead article, a list or grid with title, summary, date, reading time, tag.
2. Article: kicker, headline, standfirst, author and date, body, related, subscribe or next step.
3. Search and tags that really help.

## Reading rules
- Measure 60 to 75 characters, body 16 to 18 px, line height 1.6, headings with space above and a clear size step, anchors on headings.
- Code blocks: a monospace face, 13 to 15 px, horizontal scroll rather than wrap, a copy button, a filename or language label, syntax colors from the palette with 4.5 to 1 contrast, line highlights when needed.
- Tables and callouts: quiet, with a label (note, warning, tip) that is not color alone.
- Images and diagrams: captions, alt text, a dark-mode version when the diagram has a white background.

## Patterns
| Pattern | When |
| --- | --- |
| **Three-column docs** | Reference-heavy products. Nav, content, table of contents |
| **Guide-led** | Newcomers. A start path with steps and a visible progress |
| **API reference** | Endpoints on the left, request and response samples pinned on the right |
| **Magazine blog** | Content marketing. A strong index, a calm article template |
| **Search-first knowledge base** | Support. A large search, popular topics, a way to contact when search fails |

## Copy
Titles say the task ("Deploy to production"), not the feature. The first sentence answers the question. Steps are numbered and each has one action. Errors in docs match the error text a person will see.

## Components and states
Search with results grouped and keyboard navigation, version and language switchers, tabs for languages or package managers that remember the choice, copy buttons with a confirmation, collapsible sections, a feedback widget, empty search results with suggestions, a 404 that links to search.

## Frequent mistakes
Text 12 px; a sidebar that scrolls with the page and loses the place; a table of contents that does not follow the scroll; search that returns nothing helpful; code with no copy button; dark mode where the code colors break; headings used for style; links named "click here"; a blog index of identical cards with no summary.

## Checks for this domain
- Search is reachable from every page and works by keyboard.
- Headings are in order, the table of contents is generated from them, and anchors are stable.
- A reader can print the page.
- Long pages stay fast: images lazy, fonts limited, no layout shift.

## Needed from the user
The content (or its outline), the versions and languages supported, the audience's level, the search backend if any, and the voice rules.

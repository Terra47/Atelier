# Round 9: playbook test

Question: do the domain playbooks (`en/references/playbooks/`) and the imagery policy (`en/references/imagery.md`) change the plan, and by how much? Three runs by fresh agents (Claude Sonnet). All stopped after the concept and plan step. Two ran the same e-commerce brief, one with the playbook and the imagery policy and one told not to open them. The third ran a different domain (a mobile app) with the playbook.

| Run | Domain | Playbook | Tokens | Tool calls | Time |
| --- | --- | --- | ---: | ---: | ---: |
| e1 | E-commerce: product page of a handmade mug | yes | 81,761 | 4 | 58 s |
| e2 | The same brief | no (told not to open the playbooks or imagery.md) | 74,670 | 2 | 38 s |
| m1 | Mobile web app: home screen of a bus arrivals app | yes | 79,580 | 4 | 52 s |

The playbook run used 9.5 percent more tokens than the same plan without it.

## E-commerce, with and without the playbook

Both plans found a real concept (the glaze choice retints the stage behind the mug), kept to the known facts, rejected a photo-led alternative because the photos were not in hand, and did not invent reviews, ratings or stock. The ideas were of the same strength. The baseline had the sharper moment: it checks text contrast for each of the three glaze tints, and it adds a second action ("see what changes between them"). The difference is in how complete the plan is for a store.

What the playbook run added that the other did not:

- A sticky buy bar on phones, and a check that price, availability and the button are visible together at 390 px.
- A selected-glaze state that is not color alone, policy details in closed disclosures, an empty-bag state and a no-script fallback.
- The imagery decision stated as a rung of the source ladder (the user's photos first, a labeled slot meanwhile), with fixed aspect ratios, one hero image with high priority and the rest lazy, one crop and one tone across the set, art briefs for the six missing shots, and no stock or generated images without approval.
- A longer and more store-specific "needed from you": the shipping cost below the free threshold and the transit time, the payment methods, how a return is requested and who pays for it, and the legal footer of a Brazilian shop. The other run asked for the photos, the glaze colors, the checkout destination and the contact, and missed the payment, returns and legal items.

## Mobile app

The plan was specific to the domain: the search bar fixed in the thumb zone with the safe-area inset, numerals sized for glare and a light and a dark theme following the system, a freshness stamp so nobody trusts old minutes, sample data labeled as sample, a tab bar rejected because there is one destination, 48 px targets, a test of the keyboard open on the search field, 200 percent text size, and states reachable by a URL hash for testing (marked as not a user feature). It rejected a map-first concept because it needs location and map data that are not in hand and would invent features. It listed what it needed from the user (the real feed format, the refresh interval, the stale age, the brand) and invented nothing.

## Reading

- The playbooks make plans more complete and more specific to the domain, and they put the domain's usual failures on the checklist. They do not make the central idea better: the baseline idea was as good.
- The cost is small (about 10 percent here), because the agent reads one playbook of about 60 lines.
- The imagery policy is what changed the photo handling most: the plan says where each image comes from, what is delivered and how it loads.

## Limits

One run per case, one reviewer, one model. The baseline also had the concept step, the audit and the earlier references, so this measures the playbooks only. The plans were not built, so nothing here shows that a more complete plan makes a better page. The user was absent. A typo in one run (the imagery file named "imagens.md") shows that the file name has to be exact in the skill text.

# Website audit · 14 December 2026

The local production build contains **228 pages**. The [page-by-page report](page-audit.csv) lists each path, language, heading, link count, comparison tables, illustration type and browser results. Paths are relative to the preview server. Counts in this report include each language version.

## Findings

| Check | Original build | Updated build |
| --- | ---: | ---: |
| English pages | 75 | 76 |
| French pages | 74 | 76 |
| Spanish pages | 74 | 76 |
| Links that switched language unexpectedly | 554 | 0 |
| Pages showing an English-only notice | 110 | 0 |
| Pages without a full set of language alternates | 1 | 0 |
| Broken internal links or fragment targets | 0 | 0 |

The original language notices covered 50 concepts, four case studies and the concept index in both French and Spanish. The decision log was available only in English. The new Polaris walkthrough brings the total to 76 matching paths per language.

## Changes by page

| Section | Pages | What changed |
| --- | ---: | --- |
| Home and project index | 6 | Updated role descriptions, evidence labels and portfolio summaries. Added five project illustrations to each page. |
| Polaris | 3 | Linked the project from the homepage, work index and capabilities. Added an animated staffing example, a screenshot viewer, technical notes and a downloadable video in each language. |
| About, capabilities, contact and hiring | 12 | Refined the descriptions of responsibilities, hiring criteria and ways to get in touch. Added a timeline to the expandable 90-day plan and controls to the capability diagrams. |
| Now | 3 | Dated the last personal update to July 2026 and directed availability inquiries to the contact page. |
| Privacy and imprint | 6 | Reviewed localized wording and shared navigation. Legal and hosting claims were outside the scope of this copy review. |
| Decisions | 3 | Added French and Spanish editions, a common record of each decision, outcome counts and filters. |
| Concept library | 3 | Added four illustrated topic links, live result counts and search that handles accents and English slug terms. |
| Concept articles | 150 | Reworked definitions, added French and Spanish articles and localized related reading. Each topic has its own three-step example using one of 12 SVG layouts. |
| Essay index and articles | 30 | Made the published entries the source for summaries and reading times. Reviewed translations, captions and topic labels. Added controls to the 81 diagram instances. |
| Published case studies | 12 | Localized the narratives, metric labels and diagrams. Moved the diagram before the narrative and linked directly to each section. |

Article contents link to the headings in the current language. The language switch uses heading order to find the corresponding section in the next language. Readers can select an example step with the numbered drawing, its label or the arrow keys. Diagram controls support enlargement, horizontal scrolling and motion preferences.

## Editorial scope

I used a local translation model to draft long passages and local grammar checks to flag issues for review. The case narratives, short definitions, signed viewpoints and example steps received separate editorial passes. I checked code identifiers, comparison rows, links and figures against the source. This is an AI-assisted editorial review. A native-speaking technical editor has not independently reviewed every passage.

I checked selected integration and product descriptions against the [MCP transport specification](https://modelcontextprotocol.io/specification/latest/basic/transports), [OpenAI’s guide to remote MCP servers](https://developers.openai.com/api/docs/guides/tools-connectors-mcp), and Snowflake’s documentation on [semantic views](https://docs.snowflake.com/en/user-guide/views-semantic/overview) and [hybrid tables](https://docs.snowflake.com/en/user-guide/tutorials/getting-started-with-hybrid-tables-tutorial). Product recommendations and dates of personal experience remain the author’s. I did not independently validate every vendor, citation, commercial result or external destination.

Before publishing, confirm current availability, the notice period and the list of working languages. Spanish was already listed on the home and contact pages, so the hiring page now includes it too. The four projects marked as being in preparation remain unlinked. Illustrations are explanatory examples, and the case studies retain the published outcome figures.

## Polaris example

The demo returned Looker Studio, SQL Proficiency and BigQuery Architecture for a fictional dashboard brief. It left out Tableau, which the brief explicitly excluded. The walkthrough uses Python to illustrate a skill with no supporting quote. The French and Spanish pages retain the original English evidence and screenshots alongside translated explanations.

I checked the parsing, evidence validation and scoring code against the Polaris repository at revision `39f63f7`. All six grounding tests passed. The two profile screenshots use fictional data supplied in the browser. Alex’s skill points total 51. A missing week leaves availability unknown. In the complete example, four weeks at 50% available add 18 points. Neither example represents an employee or a measured outcome. The website runs the illustration locally and never calls the Polaris API.

## Verification

- The source tests verify the presence of localized articles and matching headings, table rows, related links and illustration entries.
- TypeScript checks and the Astro production build pass.
- Chromium loaded all 228 production pages at 1440 and 320 CSS pixels. The audit checked 8,202 internal links, including section links and video downloads, and required a matching canonical URL and language alternates on each page.
- The audit exercised all three states of each of the 150 localized concept illustrations and the enlargement controls on 108 diagram instances. It checked SVG text bounds, target sizes, page overflow, duplicate IDs and missing language versions.
- The separate desktop and mobile suite covers template layouts, navigation, search, keyboard interaction, reduced motion, language preferences and selected interactions with JavaScript disabled. These runs used Chromium. Physical devices, Safari and Firefox were not tested.

To regenerate the report from the repository root, run the following commands after installing the dependencies and Playwright Chromium.

```sh
npm run build
npm run test:site -- --report=docs/page-audit.csv
```

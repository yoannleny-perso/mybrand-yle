# Yoann Leny — Brand Site

A multilingual, recruiter-first portfolio for Yoann Leny's Data & AI leadership practice. Built with Astro, TypeScript and Tailwind CSS.

## Local development

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

The development server is available at `http://localhost:4321/` by default.

## Quality checks

```sh
npx playwright install chromium
npm run test:all
```

This runs the content tests, TypeScript checks, production build, full static-site audit and Playwright interaction tests. The static audit uses a temporary preview server and checks every built route at 320, 390, 768, 820, 1024, 1280 and 1440 pixels. It checks card edges and text alignment, article margins, image proportions, nested scrolling, fixed headers, comparison labels and both diagram sizes. The interaction suite uses port 4322.

See the [website audit](docs/website-audit.md) and [per-page results](docs/page-audit.csv). To refresh the report after a build, run `npm run test:site -- --report=docs/page-audit.csv`.

The same page checks can run in WebKit after a build.

```sh
npx playwright install webkit
npm run test:site -- --webkit
```

## Content structure

- `src/data/localized-site.ts` holds the English, French and Spanish page copy.
- `src/data/achievements.ts` contains the projects shown on the homepage and work index. Each unpublished project has a null link.
- `src/data/polaris.ts` supplies the three editions of the interactive Polaris walkthrough. The example uses a fictional profile. Keep the localized videos in `public/media/polaris/` and the screenshots in `public/images/polaris/` free of personal records.
- `src/data/decisions.ts` stores the dates, outcomes and localized decision notes.
- `src/content/case-studies/` contains English case studies at the root and translations in `fr/` and `es/`.
- `src/content/concepts/` groups English articles by discipline. French and Spanish use the `fr/` and `es/` directories. Add an example in `src/data/concept-examples.ts` for every new topic.
- `src/content/insights/` stores essays in `en/`, `fr/` and `es/`. Diagram labels live in `src/data/essay-diagrams.ts`.
- `src/components/pages/` contains shared renderers. The route files supply the locale and content.

Use the same public slug for all three editions of an article. Keep the section order aligned so the language switch can preserve the reader’s position. Prefix internal Markdown links with the destination language on French and Spanish pages.

On the bare `/` route, the first supported language in `navigator.languages` selects English, French, or Spanish. A language chosen from the header is stored as `preferred-lang` and takes precedence on later visits. Direct links to `/fr/` and `/es/` are never redirected.

Do not add confidential client detail or outcome figures unless they are approved for publication.

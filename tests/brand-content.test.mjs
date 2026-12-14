import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const read = (path) => (existsSync(path) ? readFileSync(path, 'utf8') : '');

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
  );

test('defines the five approved achievements', () => {
  const source = read('src/data/achievements.ts');
  const approved = [
    ['GroupIQ', 'A centralized reporting portal for the pharmaceutical industry in Australia.'],
    ['Polaris', 'Polaris uses AI to identify the skills a project needs, then checks them against team profiles and schedules.'],
    ['Lense Studio', 'An automated way to audit dashboards and propose improvements.'],
    ['Cap Ostrea', 'A mobile marketplace for oyster producers in Arcachon Bay.'],
    ['Media Data Studio', 'A multi-agent system that connects media platforms and builds an AI-ready data architecture.'],
  ];

  for (const [name, summary] of approved) {
    assert.match(source, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    assert.ok(source.includes(summary), `missing approved summary for ${name}`);
  }

  assert.equal((source.match(/name: '[^']+'/g) ?? []).length, 5);
});

test('puts recruiter proposition and proof on the English homepage', () => {
  const source = read('src/components/pages/RecruiterHome.astro');
  const copy = read('src/data/localized-site.ts');

  assert.ok(source.includes('RecruiterHero'));
  assert.ok(source.includes('achievements'));
  assert.ok(copy.includes('Discuss a role'));
  assert.ok(copy.includes('40+'));
  assert.ok(copy.includes('$13M+'));
  assert.ok(copy.includes('3 regions'));
});

test('makes named achievements primary on the English work index', () => {
  const source = read('src/components/pages/WorkIndex.astro');
  const copy = read('src/data/localized-site.ts');

  assert.ok(source.includes('getAchievements'));
  assert.ok(source.includes('MissionRow'));
  assert.ok(copy.includes('Supporting case studies'));
  assert.ok(copy.includes('enterprise-medallion-stack'));
});

test('keeps work routes as collection-backed shared-renderer adapters', () => {
  const index = read('src/components/pages/WorkIndex.astro');
  assert.ok(existsSync('src/components/pages/WorkDetail.astro'));
  assert.ok(index.includes('CinematicIntro'));
  assert.ok(index.includes('MissionRow'));

  for (const routePath of ['src/pages/work/[slug].astro', 'src/pages/[lang]/work/[slug].astro']) {
    const route = read(routePath);
    assert.ok(route.includes("getCollection('case-studies')"), `${routePath} must resolve the collection`);
    assert.ok(route.includes('getStaticPaths()'), `${routePath} must retain static path generation`);
    assert.ok(route.includes('WorkDetail'), `${routePath} must delegate rendering`);
    assert.doesNotMatch(route, /\brender\s*\(/, `${routePath} must not render collection content`);
  }
});

test('uses shared cinematic knowledge renderers', () => {
  for (const component of ['InsightsIndex', 'ConceptsIndex', 'InsightDetail', 'ConceptDetail', 'DecisionIndex']) {
    assert.ok(existsSync(`src/components/pages/${component}.astro`), `missing ${component}`);
  }

  assert.ok(read('src/pages/insights/index.astro').includes('InsightsIndex'));
  assert.ok(read('src/pages/[lang]/insights/[slug].astro').includes('InsightDetail'));
  assert.ok(read('src/pages/concepts/index.astro').includes('ConceptsIndex'));
  assert.ok(read('src/pages/[lang]/concepts/[slug].astro').includes('ConceptDetail'));
  assert.ok(read('src/pages/decisions.astro').includes('DecisionIndex'));
});

test('keeps knowledge routes collection-backed and delegates content rendering', () => {
  for (const routePath of [
    'src/pages/insights/index.astro',
    'src/pages/fr/insights/index.astro',
    'src/pages/es/insights/index.astro',
  ]) {
    const route = read(routePath);
    // Insights resolve through the shared locale helper so each locale gets its own
    // translation, falling back to the English source when one does not exist yet.
    assert.ok(route.includes('localizedInsights('), `${routePath} must resolve insights`);
    assert.ok(route.includes('InsightsIndex'), `${routePath} must delegate the index`);
  }

  for (const routePath of [
    'src/pages/concepts/index.astro',
    'src/pages/fr/concepts/index.astro',
    'src/pages/es/concepts/index.astro',
  ]) {
    const route = read(routePath);
    assert.ok(route.includes("getCollection('concepts')"), `${routePath} must resolve concepts`);
    assert.ok(route.includes('ConceptsIndex'), `${routePath} must delegate the index`);
  }

  for (const [routePath, renderer] of [
    ['src/pages/insights/[slug].astro', 'InsightDetail'],
    ['src/pages/[lang]/insights/[slug].astro', 'InsightDetail'],
    ['src/pages/concepts/[slug].astro', 'ConceptDetail'],
    ['src/pages/[lang]/concepts/[slug].astro', 'ConceptDetail'],
  ]) {
    const route = read(routePath);
    assert.ok(route.includes('getStaticPaths()'), `${routePath} must retain static paths`);
    assert.ok(route.includes(renderer), `${routePath} must delegate detail rendering`);
    assert.doesNotMatch(route, /\brender\s*\(/, `${routePath} must not render collection content`);
  }
});

test('preserves accessible knowledge interactions and article semantics', () => {
  const insights = read('src/components/pages/InsightsIndex.astro');
  const concepts = read('src/components/pages/ConceptsIndex.astro');
  const insightDetail = read('src/components/pages/InsightDetail.astro');
  const conceptDetail = read('src/components/pages/ConceptDetail.astro');
  const decisions = read('src/components/pages/DecisionIndex.astro');

  assert.ok(insights.includes('CinematicIntro'));
  assert.ok(insights.includes('data-filter'));
  assert.ok(concepts.includes('CinematicIntro'));
  assert.ok(concepts.includes('id="search-input"'));
  assert.ok(concepts.includes('data-depth'));
  for (const detail of [insightDetail, conceptDetail]) {
    assert.ok(detail.includes("import { render"));
    assert.ok(detail.includes('<ArticleFrame'));
    assert.ok(detail.includes('<div lang="en"><Prose><Content /></Prose></div>'));
    assert.ok(detail.includes('reading-progress'));
  }
  assert.ok(decisions.includes("signal: 'outcome'"));
  assert.ok(decisions.includes("signal: 'change'"));
  assert.ok(decisions.includes("signal: 'intelligence'"));
  assert.ok(decisions.includes('data-signal-shape'));
});

test('selects localized concept-detail labels and English-content notices', () => {
  const detail = read('src/components/pages/ConceptDetail.astro');
  assert.ok(detail.includes('const copy = detailCopy[locale]'));
  assert.ok(detail.includes("noticeLabel: 'Note sur le contenu en anglais'"));
  assert.ok(detail.includes("noticeLabel: 'Aviso de contenido en inglés'"));
  assert.ok(detail.includes('aria-label={copy.noticeLabel}'));
});

test('contains long knowledge code blocks without page-level overflow', () => {
  for (const component of ['InsightDetail', 'ConceptDetail']) {
    const detail = read(`src/components/pages/${component}.astro`);
    assert.ok(detail.includes(':global(.prose-content pre)'), `${component} must scope fenced code`);
    assert.ok(detail.includes('overflow-x: auto'), `${component} must make fenced code locally scrollable`);
  }
});

test('keeps the insights collection authoritative beyond the legacy ordering', () => {
  const index = read('src/components/pages/InsightsIndex.astro');
  assert.ok(index.includes('insights.filter((item) => item.slug !== featuredSlug)'));
  assert.ok(index.includes('const local = fromEntry(item)'));
  assert.ok(index.includes('clusterName(item.entry.data.cluster)'));
  assert.ok(index.includes('fromEntry(featured).meta'));
  assert.doesNotMatch(index, /featuredMeta|const translated:/);
});

test('initializes knowledge filters once per view-transition document', () => {
  for (const component of ['InsightsIndex', 'ConceptsIndex']) {
    const index = read(`src/components/pages/${component}.astro`);
    assert.ok(index.includes("dataset.filtersReady === 'true'"), `${component} must prevent duplicate listeners`);
    assert.ok(index.includes("dataset.filtersReady = 'true'"), `${component} must mark the current controls`);
    assert.ok(index.includes("document.addEventListener('astro:page-load'"), `${component} must rebind after navigation`);
  }
});

test('keeps decision and concept taxonomy landmarks semantically accurate', () => {
  const decisions = read('src/components/pages/DecisionIndex.astro');
  const concepts = read('src/components/pages/ConceptsIndex.astro');
  assert.doesNotMatch(decisions, /<main class="decision-log"/);
  assert.ok(decisions.includes('<section class="decision-log"'));
  assert.ok(concepts.includes("['core', 'Core']"));
  assert.ok(concepts.includes("['core', 'Essentiel']"));
  assert.ok(concepts.includes("['core', 'Esencial']"));
  assert.ok(concepts.includes("const filterDepth = (depth?: string) => depth || 'foundational'"));
});

test('keeps unpublished achievement missions non-interactive', () => {
  const achievements = read('src/data/achievements.ts');
  const missionRow = read('src/components/brand/MissionRow.astro');

  assert.equal((achievements.match(/href: null/g) ?? []).length, 4);
  assert.match(achievements, /name: 'Polaris',\s+href: '\/work\/polaris\/'/);
  assert.ok(missionRow.includes("const Tag = achievement.href ? 'a' : 'article'"));
});

test('introduces each case with its diagram and keeps the outcomes after the narrative', () => {
  const detail = read('src/components/pages/WorkDetail.astro');
  const sourceOrder = [
    'class="case-artifact"',
    '<CaseDiagram',
    'class="language-notice"',
    '<ArticleContents',
    '<div lang="en"><Prose><Content /></Prose></div>',
    'class="case-outcomes"',
  ].map((fragment) => detail.indexOf(fragment));

  assert.ok(sourceOrder.every((index) => index >= 0), 'detail must retain every narrative element');
  assert.deepEqual(sourceOrder, [...sourceOrder].sort((a, b) => a - b));
});

test('composes a semantic signal shape in work detail introductions', () => {
  const detail = read('src/components/pages/WorkDetail.astro');
  const frame = read('src/components/brand/ArticleFrame.astro');

  assert.ok(frame.includes("import { SIGNAL_SHAPES, type CinematicSignal }"));
  assert.ok(frame.includes('accent?: CinematicSignal'));
  assert.ok(frame.includes('data-signal-shape={SIGNAL_SHAPES[accent]}'));
  assert.ok(frame.includes("[data-signal-shape='diamond']"));
  assert.ok(frame.includes("[data-signal-shape='circle']"));
  assert.ok(detail.includes('accent={diagram?.accent}'));
});

test('localizes work diagram captions and language notice labels', () => {
  const detail = read('src/components/pages/WorkDetail.astro');

  assert.equal((detail.match(/diagramCaptions:/g) ?? []).length, 3);
  assert.ok(detail.includes('Agents propose actions.'));
  assert.ok(detail.includes('Les agents proposent une action.'));
  assert.ok(detail.includes('Los agentes proponen una acción.'));
  assert.ok(detail.includes("noticeLabel: 'English content notice'"));
  assert.ok(detail.includes("noticeLabel: 'Note sur le contenu en anglais'"));
  assert.ok(detail.includes("noticeLabel: 'Aviso de contenido en inglés'"));
  assert.ok(detail.includes('aria-label={copy.noticeLabel}'));
  assert.doesNotMatch(detail, /aria-label="English content notice"/);
  assert.doesNotMatch(detail, /const diagrams:[\s\S]*?caption:/);
});

test('keeps English, French, and Spanish page structure in shared renderers', () => {
  const routes = [
    ['src/pages/index.astro', "locale=\"en\""],
    ['src/pages/fr/index.astro', "locale=\"fr\""],
    ['src/pages/es/index.astro', "locale=\"es\""],
    ['src/pages/work/index.astro', "locale=\"en\""],
    ['src/pages/fr/work/index.astro', "locale=\"fr\""],
    ['src/pages/es/work/index.astro', "locale=\"es\""],
  ];

  for (const [route, locale] of routes) {
    const source = read(route);
    assert.ok(source.includes(locale), `${route} does not declare ${locale}`);
    assert.match(source, /(?:RecruiterHome|WorkIndex)/, `${route} does not use a shared renderer`);
  }

  const home = read('src/components/pages/RecruiterHome.astro');
  const hero = read('src/components/sections/RecruiterHero.astro');
  const work = read('src/components/pages/WorkIndex.astro');
  const expectedHomeSections = [
    'hero', 'decision-trace', 'achievements', 'proof',
    'capabilities', 'recruiter-fit', 'thinking', 'contact-close',
  ];
  const actualHomeSections = [...home.matchAll(/data-page-section="([^"]+)"/g)].map(([, section]) => section);
  assert.deepEqual(actualHomeSections, expectedHomeSections, 'shared home sections must use the approved source order');
  assert.ok(home.includes('<RecruiterHero'), 'shared home must compose RecruiterHero');
  assert.ok(hero.includes('<IdentityLens'), 'RecruiterHero must compose IdentityLens');
  assert.ok(home.includes('DecisionTrace'));
  assert.ok(home.includes('MissionRow'));
  assert.ok(home.includes('EvidencePanel'));
  assert.doesNotMatch(
    home + hero,
    /ribbon|lens-ring|stroke=\"#(?:9151F6|E7615F|087A55)\"/i,
  );
  assert.ok(home.includes('pathFor(`/insights/${item.slug}`)'), 'thinking cards must preserve the active locale');
  for (const section of ['work-intro', 'achievement-register', 'supporting-cases', 'work-close']) {
    assert.ok(work.includes(`data-page-section=\"${section}\"`), `missing shared work section ${section}`);
  }
});

test('delegates personal and recruiter pages to locale-shared renderers', () => {
  const matrix = [
    ['about', 'AboutPage'], ['capabilities', 'CapabilitiesPage'],
    ['contact', 'ContactPage'], ['hire', 'HirePage'], ['now', 'NowPage'],
  ];
  for (const [route, component] of matrix) {
    for (const [prefix, locale] of [['', 'en'], ['fr/', 'fr'], ['es/', 'es']]) {
      const source = read(`src/pages/${prefix}${route}.astro`);
      assert.ok(source.includes(component), `${prefix}${route} missing ${component}`);
      assert.ok(source.includes(`locale="${locale}"`), `${prefix}${route} missing ${locale}`);
    }
    assert.ok(existsSync(`src/components/pages/${component}.astro`));
  }
});

test('keeps personal-page route files as exact locale adapters', () => {
  const matrix = [
    ['about', 'AboutPage'], ['capabilities', 'CapabilitiesPage'],
    ['contact', 'ContactPage'], ['hire', 'HirePage'], ['now', 'NowPage'],
  ];

  for (const [route, component] of matrix) {
    for (const [prefix, locale, depth] of [['', 'en', '..'], ['fr/', 'fr', '../..'], ['es/', 'es', '../..']]) {
      const expected = `---\nimport ${component} from '${depth}/components/pages/${component}.astro';\n---\n<${component} locale="${locale}" />`;
      assert.equal(read(`src/pages/${prefix}${route}.astro`).trim(), expected);
    }
  }
});

test('shares compact legal composition across locales', () => {
  for (const kind of ['privacy', 'imprint']) {
    for (const [prefix, locale, depth] of [['', 'en', '..'], ['fr/', 'fr', '../..'], ['es/', 'es', '../..']]) {
      const routePath = `src/pages/${prefix}${kind}.astro`;
      const source = read(routePath);
      assert.ok(source.includes('LegalPage'));
      assert.ok(source.includes(`locale="${locale}"`));
      assert.ok(source.includes(`kind="${kind}"`));
      assert.equal(
        source.trim(),
        `---\nimport LegalPage from '${depth}/components/pages/LegalPage.astro';\n---\n<LegalPage locale="${locale}" kind="${kind}" />`,
        `${routePath} must remain an exact locale/kind adapter`,
      );
    }
  }
});

test('renders legal copy from typed safe segments', () => {
  const renderer = read('src/components/pages/LegalPage.astro');
  const copy = read('src/data/localized-site.ts');

  assert.ok(renderer.includes('CinematicIntro'));
  assert.ok(renderer.includes('variant="utility"'));
  assert.ok(renderer.includes('<Container size="narrow">'));
  assert.ok(renderer.includes('<Prose>'));
  assert.ok(renderer.includes('paragraph.map'));
  assert.ok(renderer.includes('segment.href'));
  assert.ok(renderer.includes('<strong>{segment.text}</strong>'));
  assert.doesNotMatch(renderer, /set:html|innerHTML/);
  assert.ok(copy.includes('export interface LegalSegment'));
  assert.ok(copy.includes('paragraphs: LegalSegment[][]'));
});

test('preserves every legacy personal-page fragment exactly once', () => {
  const copy = read('src/data/localized-site.ts');
  const expected = {
    AboutPage: ['header'],
    CapabilitiesPage: ['header', 'engagement-model', 'closing'],
    ContactPage: ['header', 'paths', 'what-to-include', 'expectation', 'closing'],
    HirePage: ['header', 'facts', 'fit', 'ninety-days', 'plan-phases', 'phase-1', 'phase-2', 'phase-3', 'evidence', 'closing'],
    NowPage: ['header'],
  };

  for (const [component, ids] of Object.entries(expected)) {
    const source = read(`src/components/pages/${component}.astro`);
    for (const id of ids) {
      if (component === 'HirePage' && id.startsWith('phase-')) {
        assert.equal((source.match(/id=\{phase\.id\}/g) ?? []).length, 1, 'HirePage must expose each phase ID');
        assert.equal((copy.match(new RegExp(`id: '${id}'`, 'g')) ?? []).length, 3, `all locales must define #${id}`);
        continue;
      }
      assert.equal((source.match(new RegExp(`id=["'{]${id}["'}]`, 'g')) ?? []).length, 1, `${component} must expose #${id} once`);
    }
    assert.ok(source.includes('data-page-section='), `${component} must retain page-section hooks`);
  }

  const capabilities = read('src/components/pages/CapabilitiesPage.astro');
  const about = read('src/components/pages/AboutPage.astro');
  assert.ok(capabilities.includes('id={practice.id}'));
  assert.ok(about.includes('id={section.id}'));
  for (const id of ['bio', 'principles', 'track-record', 'stack', 'writing', 'closing']) {
    assert.equal((copy.match(new RegExp(`id: '${id}'`, 'g')) ?? []).length, 1, `About section model must define #${id} once`);
  }
});

test('uses actionable localized contact links with honest request labels', () => {
  const copy = read('src/data/localized-site.ts');
  const contactBlock = copy.slice(copy.indexOf('const contactPages'), copy.indexOf('const nowPageSources'));

  assert.doesNotMatch(contactBlock, /href: '#'/);
  assert.equal((contactBlock.match(/kind: 'call'/g) ?? []).length, 3);
  assert.equal((contactBlock.match(/href: 'mailto:/g) ?? []).length, 6);
  assert.ok(contactBlock.includes("actionLabel: 'Request a slot'"));
  assert.ok(contactBlock.includes("actionLabel: 'Demander un créneau'"));
  assert.ok(contactBlock.includes("actionLabel: 'Solicitar un horario'"));
});

test('moves utility intro offsets before portrait collision widths', () => {
  for (const component of ['AboutPage', 'CapabilitiesPage', 'ContactPage', 'HirePage', 'NowPage']) {
    const source = read(`src/components/pages/${component}.astro`);
    assert.equal((source.match(/@media \(max-width: 68\.75rem\)/g) ?? []).length, 1, `${component} needs the safe breakpoint`);
    assert.doesNotMatch(source, /@media \(max-width: 60rem\)/);
  }
});

test('makes the engagement table a localized keyboard-scroll region', () => {
  const source = read('src/components/pages/CapabilitiesPage.astro');

  assert.ok(source.includes('<div class="table-scroll" tabindex="0" role="region" aria-label={copy.engagement.title}>'));
  assert.ok(source.includes('<table>'));
  assert.ok(source.includes('</table>'));
});

test('models About and Now as required shared linear sections and page CTAs', () => {
  const copy = read('src/data/localized-site.ts');
  const about = read('src/components/pages/AboutPage.astro');
  const now = read('src/components/pages/NowPage.astro');

  assert.match(copy, /export interface LocalizedPersonalPage[^\{]*\{[\s\S]*?sections:/);
  assert.match(copy, /export interface LocalizedPersonalPage[^\{]*\{[\s\S]*?primaryCta\?:/);
  assert.match(copy, /export interface LocalizedPersonalPage[^\{]*\{[\s\S]*?secondaryCta\?:/);
  assert.ok(about.includes('copy.sections.map'));
  assert.ok(now.includes('copy.sections.map'));
  assert.match(copy, /interface AboutCopy extends LocalizedPersonalPage<AboutSection>/);
  assert.match(copy, /interface NowCopy extends LocalizedPersonalPage<NowSection>/);
});

test('keeps engagement-note spacing and punctuation in localized copy', () => {
  const renderer = read('src/components/pages/CapabilitiesPage.astro');
  const copy = read('src/data/localized-site.ts');
  const engagementBlock = copy.slice(copy.indexOf('const capabilityPageSources'), copy.indexOf('const capabilitySignals'));

  assert.ok(renderer.includes('{copy.engagement.note.before}<a'));
  assert.ok(renderer.includes('</a>{copy.engagement.note.after}'));
  assert.doesNotMatch(renderer, /note\.before\}\s+<a/);
  assert.doesNotMatch(renderer, /<\/a>\s+\{copy\.engagement\.note\.after/);
  assert.equal((engagementBlock.match(/after: '\. /g) ?? []).length, 2, 'French and Spanish own their period spacing');
  assert.ok(engagementBlock.includes("before: 'I take on a small number of engagements per year. Capacity is announced on the '"));
  assert.ok(engagementBlock.includes("after: ' page. For specific availability"));
});

test('keeps capabilities mission names aligned with the approved achievement registry', () => {
  const achievements = read('src/data/achievements.ts');
  const copy = read('src/data/localized-site.ts');
  const approved = [...achievements.matchAll(/name: '([^']+)'/g)].map(([, name]) => name);
  const capabilityMissions = [...copy.matchAll(/missions: \[([^\]]*)\]/g)]
    .flatMap(([, list]) => [...list.matchAll(/'([^']+)'/g)].map(([, name]) => name));

  assert.deepEqual(approved, ['GroupIQ', 'Polaris', 'Lense Studio', 'Cap Ostrea', 'Media Data Studio']);
  assert.deepEqual([...new Set(capabilityMissions)].sort(), [...approved].sort());
  assert.ok(approved.every((name) => capabilityMissions.filter((mission) => mission === name).length >= 3));
});

test('keeps secondary-page cinematic introductions compact and lens-free', () => {
  for (const component of ['AboutPage', 'CapabilitiesPage', 'ContactPage', 'HirePage', 'NowPage']) {
    const source = read(`src/components/pages/${component}.astro`);
    assert.ok(source.includes('variant="utility"'), `${component} must use the compact intro`);
    assert.doesNotMatch(source, /IdentityLens|identity-orbit|lens-ring|ribbon/i);
  }
});

test('keeps small homepage utility text on accessible neutral ink', () => {
  const home = read('src/components/pages/RecruiterHome.astro');
  const hero = read('src/components/sections/RecruiterHero.astro');

  assert.doesNotMatch(hero, /\.recruiter-hero__role\s*\{[^}]*color:\s*var\(--signal-intelligence\)/s);
  assert.doesNotMatch(home, /\.row-index\s*\{[^}]*color:\s*var\(--signal-intelligence\)/s);
  assert.doesNotMatch(home, /\.scene-link:hover[^}]*color:\s*var\(--signal-intelligence\)/s);
  assert.equal(
    (home.match(/color:\s*var\(--signal-intelligence\)/g) ?? []).length,
    1,
    'purple text is reserved for the large thinking-row heading state',
  );
});

test('contains a complete localized content model for the shared pages', () => {
  const source = read('src/data/localized-site.ts');

  for (const locale of ['en', 'fr', 'es']) {
    assert.match(source, new RegExp(`\\b${locale}: \\{`), `missing ${locale} localized copy`);
  }

  assert.ok(source.includes('I build the data and AI systems leaders can trust.'));
  assert.ok(source.includes('Je conçois des systèmes de données et d’IA fiables pour les dirigeants.'));
  assert.ok(source.includes('Diseño sistemas de datos e IA en los que la dirección puede confiar.'));
  assert.ok(source.includes('Strategy is only real when a team can run it on Monday.'));
  assert.ok(source.includes("Une stratégie prend vie quand l’équipe sait quoi faire dès lundi matin."));
  assert.ok(source.includes('Una estrategia cobra sentido cuando el equipo sabe qué hacer el lunes.'));
  assert.equal((source.match(/orbitLabel:/g) ?? []).length, 4, 'the interface and all three locales declare orbit copy');
});

test('uses browser language on the bare root while preserving an explicit choice', () => {
  const source = read('src/layouts/Layout.astro');

  assert.ok(source.includes("path !== '/'"));
  assert.ok(source.includes("localStorage.getItem('preferred-lang')"));
  assert.ok(source.includes('navigator.languages'));
  assert.ok(source.includes('navigator.language'));
  assert.ok(source.includes("window.location.replace(homeFor(targetLang))"));
});

test('loads an optimized portrait in the landing hero', () => {
  const hero = read('src/components/sections/RecruiterHero.astro');
  const lens = read('src/components/brand/IdentityLens.astro');

  assert.ok(hero.includes('<IdentityLens'));
  assert.ok(hero.includes('eager'));
  assert.ok(lens.includes('<picture>'));
  assert.ok(lens.includes('/images/portrait-960.webp'));
  assert.ok(lens.includes('/images/portrait.jpeg'));
  assert.ok(lens.includes("fetchpriority={eager ? 'high' : 'auto'}"));
  assert.ok(lens.includes('width="960"'));
  assert.ok(lens.includes('height="1280"'));
  assert.doesNotMatch(hero + lens, /grayscale/);
  assert.ok(existsSync('public/images/portrait-960.webp'));
});

test('provides shared keyboard navigation and active-page semantics', () => {
  const layout = read('src/layouts/Layout.astro');
  const header = read('src/components/layout/Header.astro');
  const globalCss = read('src/styles/global.css');

  assert.ok(layout.includes('skip-link'));
  assert.ok(layout.includes('id="main-content"'));
  assert.ok(header.includes('aria-current'));
  assert.ok(header.includes("event.key === 'Escape'"));
  assert.ok(globalCss.includes('.skip-link'));
});

test('keeps the cinematic shell accessible and locale aware', () => {
  const header = read('src/components/layout/Header.astro');
  const footer = read('src/components/layout/Footer.astro');
  const layout = read('src/layouts/Layout.astro');
  const prose = read('src/components/primitives/Prose.astro');
  assert.ok(header.includes('aria-current'));
  assert.ok(header.includes("event.key === 'Escape'"));
  assert.ok(header.includes('data-lang-switch'));
  assert.match(header, /try\s*\{\s*localStorage\.setItem\('preferred-lang', targetLang\);\s*\}\s*catch\s*\{/);
  assert.ok(header.includes("document.body.style.overflow = 'hidden'"));
  assert.ok(header.includes('document.body.style.overflow = previousOverflow'));
  assert.ok(header.includes('window.scrollTo(0, lockedScrollY)'));
  assert.ok(header.includes('if (restoreFocus) btn.focus({ preventScroll: true })'));
  assert.equal((header.match(/xl:flex/g) ?? []).length, 2);
  assert.equal((header.match(/xl:hidden/g) ?? []).length, 2);
  assert.doesNotMatch(header, /\blg:(?:flex|hidden)\b/);
  assert.ok(footer.includes("Astro.currentLocale"));
  assert.ok(layout.includes("if (path !== '/') return"));
  assert.ok(layout.includes('navigator.languages'));
  assert.ok(layout.includes("localStorage.getItem('preferred-lang')"));
  assert.ok(layout.includes('window.location.replace(homeFor(targetLang))'));
  assert.ok(prose.includes('max-width: 72ch'));
  assert.doesNotMatch(header + footer, /#2446FF|surface-indigo|surface-purple/i);
});

test('uses an Open Graph image that exists in public assets', () => {
  const layout = read('src/layouts/Layout.astro');
  const svg = read('public/og/home.svg');
  const png = readFileSync('public/og/home.png');
  const approvedPalette = new Set(['#050505', '#24262B', '#FFFFFF', '#F3F3F1', '#9151F6', '#E7615F', '#087A55']);

  assert.ok(layout.includes("'/og/home.png'"));
  assert.ok(existsSync('public/og/home.png'));
  assert.match(svg, /width="1200" height="630" viewBox="0 0 1200 630"/);
  assert.match(svg, /recruiters|leadership|leaders/i);
  assert.doesNotMatch(svg, /<(?:circle|ellipse|path|line|polyline|radialGradient|linearGradient|filter)\b/i);
  for (const color of svg.match(/#[0-9A-Fa-f]{6}/g) ?? []) {
    assert.ok(approvedPalette.has(color.toUpperCase()), `unapproved OG color ${color}`);
  }
  assert.equal(png.readUInt32BE(16), 1200, 'OG PNG width');
  assert.equal(png.readUInt32BE(20), 630, 'OG PNG height');
});

test('keeps controlled-vibrant product source free of legacy glass and glow', () => {
  const productCss = read('src/styles/tokens.css') + read('src/styles/global.css') + read('src/components/pages/ConceptsIndex.astro');
  assert.doesNotMatch(productCss, /backdrop-filter|backdrop-blur|gradient|signal-glow|ambient-blur|pill-nav|surface-(?:indigo|green|blue|purple|rose)/i);
  for (const dormant of [
    'src/components/sections/Hero.tsx',
    'src/components/sections/AchievementCard.astro',
    'src/components/sections/ProofStrip.astro',
    'src/components/sections/AsymmetricCard.astro',
  ]) assert.equal(existsSync(dormant), false, `${dormant} must not retain unreachable legacy styling`);
});

test('keeps every essay reachable in every locale', () => {
  const slugOf = (file) => (read(file).match(/^slug:\s*"([^"]+)"/m) || [])[1];
  const english = walk('src/content/insights/en').filter((path) => /\.mdx?$/.test(path));

  assert.ok(english.length > 0, 'the English set is the canonical essay list');

  for (const locale of ['fr', 'es']) {
    const dir = `src/content/insights/${locale}`;
    const englishSlugs = new Set(english.map(slugOf));
    const translations = walk(dir).filter(path => /\.mdx?$/.test(path));
    assert.deepEqual(new Set(translations.map(slugOf)), englishSlugs, `${locale} essay coverage`);
    assert.equal(translations.length, english.length);
    for (const file of translations) {
      const slug = slugOf(file);
      assert.ok(slug, `${file} must declare a slug`);
      assert.ok(englishSlugs.has(slug), `${file} has slug "${slug}" with no English source`);
    }
  }
});

test('localizes essay diagrams rather than hardcoding one language', () => {
  const diagram = read('src/components/visuals/EssayDiagram.astro');

  // Scenes are data, so the component resolves labels per locale rather than
  // embedding a dictionary of its own.
  assert.ok(diagram.includes('set[locale] ?? set.en'), 'labels resolve per locale, with an English fallback');
  assert.ok(diagram.includes("from '../../data/essay-diagrams'"), 'scenes come from the shared data file');
  // Same motion grammar as CaseDiagram, so the global reduced-motion and no-JS
  // fallbacks already cover these diagrams too.
  assert.ok(diagram.includes('diagram-draw'), 'draw-in animation hook');
  assert.ok(diagram.includes('data-canvas tabindex="0" role="region"'), 'keyboard users can pan the diagram');
  assert.doesNotMatch(diagram, /<svg[^>]*aria-hidden="true"/, 'text labels stay available to screen readers');
  assert.ok(diagram.includes('figcaption'), 'the caption explains the diagram');

  for (const locale of ['en', 'fr', 'es']) {
    for (const file of walk(`src/content/insights/${locale}`).filter((path) => path.endsWith('.mdx'))) {
      const essay = read(file);
      const scenes = [...essay.matchAll(/<EssayDiagram\s+scene="([^"]+)"\s+locale="([^"]+)"/g)];
      assert.equal(scenes.length, 3, `${file} must carry three diagrams`);
      for (const [, , sceneLocale] of scenes) {
        assert.equal(sceneLocale, locale, `${file} must pass its own locale to every diagram`);
      }
    }
  }
});

test('keeps every essay diagram scene defined in all three locales', () => {
  const data = read('src/data/essay-diagrams.ts');

  // Every scene referenced by an essay must exist, or the component throws at build.
  const referenced = new Set();
  for (const locale of ['en', 'fr', 'es']) {
    for (const file of walk(`src/content/insights/${locale}`).filter((path) => path.endsWith('.mdx'))) {
      for (const [, id] of read(file).matchAll(/<EssayDiagram\s+scene="([^"]+)"/g)) referenced.add(id);
    }
  }
  assert.ok(referenced.size > 0, 'essays must reference scenes');
  for (const id of referenced) {
    assert.match(data, new RegExp(`'${id}': \\{`), `scene "${id}" must be defined`);
  }
});

test('names both concept filter dimensions in every locale', () => {
  const source = read('src/components/pages/ConceptsIndex.astro');

  for (const [cluster, depth] of [['Cluster', 'Depth'], ['Pôle', 'Niveau'], ['Pilar', 'Nivel']]) {
    assert.match(source, new RegExp(`filterLabels: \\{ cluster: '${cluster}', depth: '${depth}' \\}`), `${cluster}/${depth} labels`);
  }
  for (const group of ['cluster', 'depth']) {
    assert.ok(source.includes(`id="${group}-filters" role="group" aria-labelledby="${group}-filters-label"`), `${group} group semantics`);
    assert.ok(source.includes(`id="${group}-filters-label"`), `${group} visible label`);
  }
  // The definition must not share a grid track with the title, or it starves it to zero width.
  assert.ok(source.includes('<div class="concept-text">'), 'title and definition share one track');
  assert.doesNotMatch(source, /\.filter-groups[^{]*\{[^}]*overflow-x: auto/, 'filter chips wrap instead of scrolling out of view');
  assert.ok(source.includes('top: var(--header-height)'), 'sticky toolbar clears the fixed header');
});

test('gives every shared component a live consumer', () => {
  // .mdx counts as a consumer: essays import diagram components directly.
  const sources = walk('src').filter((path) => /\.(astro|tsx|ts|mdx)$/.test(path));
  const specifiers = new Set(
    sources
      .flatMap((path) => [...read(path).matchAll(/from\s+'([^']+)'/g)].map(([, specifier]) => specifier))
      .map((specifier) => specifier.split('/').pop().replace(/\.(astro|tsx|ts)$/, '')),
  );

  const orphans = walk('src/components')
    .filter((path) => /\.(astro|tsx|ts)$/.test(path))
    .filter((path) => !specifiers.has(path.split('/').pop().replace(/\.(astro|tsx|ts)$/, '')));

  assert.deepEqual(orphans, [], 'every component must be imported by a route or another component');
});

test('ships no client framework runtime', () => {
  const manifest = JSON.parse(read('package.json'));
  const dependencies = { ...manifest.dependencies, ...manifest.devDependencies };

  for (const runtime of ['react', 'react-dom', '@astrojs/react', '@types/react', '@types/react-dom', '@phosphor-icons/react', 'framer-motion']) {
    assert.equal(runtime in dependencies, false, `${runtime} must not remain a dependency`);
  }
  for (const font of ['@fontsource-variable/fraunces', '@fontsource-variable/inter-tight', '@fontsource/jetbrains-mono']) {
    assert.equal(font in dependencies, false, `${font} is never loaded by the shell`);
  }
  assert.doesNotMatch(read('astro.config.mjs'), /react/i);
  assert.equal(walk('src').some((path) => path.endsWith('.tsx')), false, 'no .tsx component may remain');
});


test('owns capability signals semantically in locale-parity data', () => {
  const data = read('src/data/localized-site.ts');
  const renderer = read('src/components/pages/CapabilitiesPage.astro');
  const expected = {
    'agentic-ai-architecture': 'intelligence',
    'data-platforms': 'outcome',
    'strategic-data-ops': 'change',
    'team-orchestration': 'change',
    'executive-enablement': 'intelligence',
  };

  assert.ok(data.includes('signal: CinematicSignal'));
  for (const [id, signal] of Object.entries(expected)) {
    assert.match(data, new RegExp(`'${id}': '${signal}'`), `${id} must use ${signal}`);
  }
  assert.ok(data.includes('signal: capabilitySignals[practice.id]'));
  assert.ok(renderer.includes('accent={practice.signal}'));
  assert.doesNotMatch(renderer, /index\s*%\s*3/);
});

test('marks English collection bodies and defers the secondary portrait', () => {
  for (const component of ['WorkDetail', 'InsightDetail', 'ConceptDetail']) {
    assert.ok(read(`src/components/pages/${component}.astro`).includes('<div lang="en"><Prose><Content /></Prose></div>'));
  }
  assert.match(read('src/components/pages/InsightDetail.astro'), /portrait-960\.webp[^>]*loading="lazy"/s);
});

test('omits collection metadata when source values are absent', () => {
  const work = read('src/components/pages/WorkDetail.astro');
  const insight = read('src/components/pages/InsightDetail.astro');
  const index = read('src/components/pages/InsightsIndex.astro');

  assert.doesNotMatch(work, /yearStart \|\| entry\.data\.yearEnd \|\| '2026'/);
  assert.doesNotMatch(insight, /readingTime \|\| '10'|publishedAt \|\| '2026'/);
  assert.doesNotMatch(index, /readingTime \|\| '10'|publishedAt \|\| '2026'/);
  assert.ok(work.includes('const eyebrowParts'));
  assert.ok(insight.includes('entry.data.readingTime &&'));
  assert.ok(index.includes('meta: metadata.length > 0 ? metadata.join'));
});

test('keeps the footer recruiter proposition semantically aligned across locales', () => {
  const footer = read('src/components/layout/Footer.astro');
  assert.ok(footer.includes('I lead data and AI teams with the day-to-day work of the business in mind.'));
  assert.ok(footer.includes("Je dirige des équipes de données et d’IA en partant du travail quotidien des métiers."));
  assert.ok(footer.includes('Dirijo equipos de datos e IA a partir de las necesidades diarias de la empresa.'));
  assert.doesNotMatch(footer, /meilleurs systèmes d'exploitation|mejores sistemas operativos/);
});

test('caps shared display type for readable page openings', () => {
  const tokens = read('src/styles/tokens.css');

  assert.ok(tokens.includes('--t-display-xl-size: clamp(44px, 6vw, 80px)'));
  assert.ok(tokens.includes('--t-display-l-size: clamp(40px, 5vw, 72px)'));
  assert.doesNotMatch(tokens, /--t-display-(?:xl|l)-size:[^;]*100px/);
});

test('defines the approved cinematic identity-lens tokens', () => {
  const tokens = read('src/styles/tokens.css');
  const layout = read('src/layouts/Layout.astro');

  for (const declaration of [
    '--ink-1000: #050505',
    '--ink-900: #24262B',
    '--paper-0: #FFFFFF',
    '--paper-50: #F3F3F1',
    '--signal-intelligence: #9151F6',
    '--signal-change: #E7615F',
    '--signal-outcome: #087A55',
  ]) assert.ok(tokens.includes(declaration), `missing ${declaration}`);

  assert.ok(tokens.includes("--font-display: 'Archivo Variable'"));
  assert.ok(tokens.includes("--font-mono: 'Azeret Mono'"));
  assert.ok(layout.includes("@fontsource-variable/archivo"));
  assert.ok(layout.includes("@fontsource/azeret-mono"));
  assert.doesNotMatch(tokens, /--signal:\s*#2446FF/i);
});

test('reveals cinematic content through initialization and reduced-motion fallbacks', () => {
  const layout = read('src/layouts/Layout.astro');
  const globalCss = read('src/styles/global.css');

  assert.equal(
    (layout.match(/\.cinematic-reveal:not\(\.is-revealed\)/g) ?? []).length,
    2,
    'cinematic reveals must be owned by the initializer and its safety net',
  );
  assert.ok(globalCss.includes(`html.js .cinematic-reveal,
  html.js .scroll-reveal,
  html.js [data-stagger] > * {
    opacity: 1 !important;
    transform: none !important;`));
});

test('provides bounded cinematic brand primitives', () => {
  const expected = [
    'IdentityLens', 'CinematicIntro', 'DecisionTrace', 'SceneHeading',
    'EvidencePanel', 'MissionRow', 'ArticleFrame',
  ];
  for (const name of expected) {
    const path = `src/components/brand/${name}.astro`;
    assert.ok(existsSync(path), `missing ${path}`);
  }

  const lens = read('src/components/brand/IdentityLens.astro');
  assert.ok(lens.includes('/images/portrait-960.webp'));
  assert.ok(lens.includes('/images/portrait.jpeg'));
  assert.ok(lens.includes('identity-orbit'));
  assert.doesNotMatch(lens, /#9151F6|#E7615F|#087A55|lens-ring|ribbon/i);
});

test('gives every cinematic signal a visible non-color shape', () => {
  const contractPath = 'src/components/brand/cinematic-contracts.ts';
  assert.ok(existsSync(contractPath), `missing ${contractPath}`);
  const contract = read(contractPath);
  const trace = read('src/components/brand/DecisionTrace.astro');
  const evidence = read('src/components/brand/EvidencePanel.astro');

  assert.ok(contract.includes("change: 'square'"));
  assert.ok(contract.includes("intelligence: 'diamond'"));
  assert.ok(contract.includes("outcome: 'circle'"));
  assert.ok(trace.includes('type DecisionSteps'));
  assert.ok(trace.includes('steps: DecisionSteps'));
  assert.ok(trace.includes('data-signal-shape={SIGNAL_SHAPES[step.signal]}'));
  assert.ok(evidence.includes('data-signal-shape={SIGNAL_SHAPES[metric.signal]}'));
  for (const source of [trace, evidence]) {
    assert.ok(source.includes("[data-signal-shape='diamond']"));
    assert.ok(source.includes('rotate(45deg)'));
    assert.ok(source.includes("[data-signal-shape='circle']"));
    assert.ok(source.includes('border-radius: 50%'));
  }
});

test('keeps evidence metrics valid definition-list groups', () => {
  const evidence = read('src/components/brand/EvidencePanel.astro');

  assert.match(evidence, /<dt>\{metric\.label\}<\/dt>[\s\S]*?<dd[^>]*>\{metric\.value\}<\/dd>/);
  assert.match(evidence, /metric\.description && <dd[^>]*>\{metric\.description\}<\/dd>/);
  assert.doesNotMatch(evidence, /metric\.description && <p>/);
});

test('gives each identity lens a unique orbit path id', () => {
  const lens = read('src/components/brand/IdentityLens.astro');

  assert.ok(lens.includes('crypto.randomUUID()'));
  assert.ok(lens.includes('id={orbitId}'));
  assert.ok(lens.includes('href={`#${orbitId}`}'));
});

test('shows the identity portrait immediately for reduced-motion users', () => {
  const lens = read('src/components/brand/IdentityLens.astro');

  assert.match(
    lens,
    /@media \(prefers-reduced-motion: reduce\)\s*\{\s*html\.js \.identity-lens__portrait\s*\{[^}]*animation:\s*none[^}]*opacity:\s*1[^}]*clip-path:\s*none[^}]*transform:\s*none/s,
  );
});

test('every case and concept has a complete article in each language', () => {
  for (const group of ['case-studies', 'concepts']) {
    const root = 'src/content/' + group;
    const source = walk(root).filter(path => path.endsWith('.md') && !/\/(fr|es)\//.test(path));
    const slugOf = text => text.match(/^slug: "([^"]+)"/m)?.[1];
    const structure = text => ({
      headings: text.match(/^##+ /gm)?.length,
      rows: text.match(/^\|.*\|$/gm)?.length,
      links: [...text.matchAll(/\]\(\/(?:(?:fr|es)\/)?((?:work|concepts)\/[^)]+)\)/g)].map(match => match[1]).sort(),
    });
    for (const lang of ['fr', 'es']) {
      const localized = walk(`${root}/${lang}`);
      assert.equal(localized.length, source.length, `${lang} ${group} file count`);
      for (const file of source) {
        const english = read(file);
        const slug = slugOf(english);
        assert.ok(slug, file);
        const translation = read(`${root}/${lang}/${slug}.md`);
        assert.equal(slugOf(translation), slug, `${lang} ${file}`);
        assert.deepEqual(structure(translation), structure(english), `${lang} ${file} section, row and link parity`);
        assert.doesNotMatch(translation, /\]\(\/(?:work|concepts)\//, `${lang} ${file} links must stay in language`);
        assert.doesNotMatch(translation, /[\u4e00-\u9fff]|<\|im_end\|>|### Task|### Source Data/);
        assert.notEqual(translation.split('---')[2], english.split('---')[2]);
        if (group === 'concepts') {
          assert.ok(read('src/data/concept-examples.ts').includes(`'${slug}': {`), slug);
          assert.equal(translation.match(/— Yoann/g)?.length, 1, slug);
        }
      }
    }
  }
});

// Run against a fresh build with npm run test:site. Optionally pass --report=path.csv.
import { chromium } from '@playwright/test';
import { preview } from 'astro';
import { readdirSync, writeFileSync } from 'node:fs';

const files = readdirSync('dist', { recursive: true });
const routes = files
  .filter(path => /(^|\/)index\.html$/.test(path))
  .map(path => '/' + path.replace(/index\.html$/, ''))
  .sort();
if (!routes.length) throw new Error('Build the website before running the audit.');

const widths = [1440, 320];
const report = process.argv.find(arg => arg.startsWith('--report='))?.slice('--report='.length);
const results = new Map();
const errors = new Set();
const normalize = pathname => pathname.replace(/\/?$/, '/');
const localeOf = path => path.match(/^\/(es|fr)\//)?.[1] ?? 'en';
const localize = (path, locale) => (locale === 'en' ? '' : '/' + locale) + path.replace(/^\/(es|fr)\//, '/');

async function inspect(width, browser, server) {
  const page = await browser.newPage({
    locale: 'en-US', reducedMotion: 'reduce', viewport: { width, height: 900 },
  });
  page.on('pageerror', error => errors.add(`${page.url()} ${error.message}`));
  page.on('console', msg => {
    if (msg.type() === 'error') errors.add(`${page.url()} ${msg.text()}`);
  });
  for (const path of routes) {
    const fail = message => errors.add(`${path} (${width}px) ${message}`);
    const response = await page.goto(`http://127.0.0.1:${server.port}${path}`);
    if (response?.status() !== 200) fail(`HTTP ${response?.status()}`);
    const data = await page.evaluate(async () => {
      await document.fonts.ready;
      const all = selector => Array.from(document.querySelectorAll(selector));
      const problems = [];
      const title = document.querySelector('main h1')?.innerText;
      if (!title || all('h1').length !== 1) problems.push('expected one page heading');
      if (document.documentElement.scrollWidth > innerWidth + 1) problems.push('horizontal overflow');
      if (document.querySelector('.language-notice, .english-notice')) problems.push('language fallback');
      const ids = all('[id]').map(node => node.id);
      if (new Set(ids).size !== ids.length) problems.push('duplicate id');
      for (const image of document.images) {
        if (!image.hasAttribute('alt') || (image.complete && !image.naturalWidth)) problems.push(`image ${image.src}`);
      }
      const canonical = document.querySelector('link[rel="canonical"]');
      const alternates = Object.fromEntries(all('link[hreflang]').map(node => [node.hreflang, node.pathname || new URL(node.href).pathname]));
      const links = all('a[href]').filter(link =>
        link.origin === location.origin || (canonical && link.origin === new URL(canonical.href).origin)
      ).map(link => [link.pathname, decodeURIComponent(link.hash.slice(1)), link.hasAttribute('download'), link.hreflang]);
      const description = document.querySelector('meta[name="description"]')?.content;
      if (!description || !document.title) problems.push('missing metadata');
      for (const control of all('a[href],button,input,select,textarea')) {
        const rect = control.getBoundingClientRect();
        if (rect.width && rect.height && (rect.width < 24 || rect.height < 24)) {
          problems.push(`small target: ${control.tagName} ${control.textContent.trim().slice(0, 35)}`);
        }
      }
      const examples = all('figure[data-illustration]');
      for (const example of examples) {
        const pins = example.querySelectorAll('.pin');
        if (pins.length !== 3) problems.push('expected three example steps');
        for (const pin of pins) {
          pin.click();
          const text = document.getElementById(pin.control?.getAttribute('aria-describedby'));
          if (!pin.control?.checked || !text?.getClientRects().length || !text.textContent.trim()) {
            problems.push('example step failed');
          }
        }
      }
      for (const diagram of all('.diagram-draw [data-canvas] svg')) {
        const toggle = diagram.closest('figure').querySelector('[data-enlarge]');
        if (toggle) {
          const width = diagram.getBoundingClientRect().width;
          toggle.click();
          if (width >= diagram.getBoundingClientRect().width) problems.push('diagram did not enlarge');
          toggle.click();
        } else problems.push('missing diagram controls');
        const labels = [...diagram.querySelectorAll('text')].map(node => ({
          name: node.textContent.trim(), rect: node.getBoundingClientRect(),
        }));
        const box = diagram.getBoundingClientRect();
        for (const [i, { name, rect }] of labels.entries()) {
          if (rect.left < box.left - 1 || rect.right > box.right + 1 ||
              rect.top < box.top - 1 || rect.bottom > box.bottom + 1) problems.push(`clipped SVG label "${name}"`);
          for (const b of labels.slice(i + 1)) {
            if (rect.right > b.rect.left + 1 && rect.left < b.rect.right - 1 &&
                rect.bottom > b.rect.top + 1 && rect.top < b.rect.bottom - 1) {
              problems.push(`overlap "${name}" and "${b.name}"`);
            }
          }
        }
      }
      return {
        problems, title, ids, links, alternates, language: document.documentElement.lang,
        canonical: canonical && new URL(canonical.href).pathname,
        headings: all('main .prose-content h2').length,
        tables: all('main .prose-content table').map(table => [...table.rows].map(row => row.cells.length)),
        diagrams: all('main .diagram-draw').length,
        marks: all('main .topic-mark').length,
        illustration: examples[0]?.dataset.illustration || document.querySelector('main [data-walkthrough]')?.dataset.walkthrough || '',
        firstParagraph: document.querySelector('main .prose-content p')?.textContent.trim(),
      };
    });
    data.problems.forEach(fail);
    if (data.language !== localeOf(path)) fail('wrong document language');
    if (!data.canonical || normalize(data.canonical) !== path) fail('invalid canonical');
    if (/\/concepts\/[^/]+\/$/.test(path) && !data.illustration) fail('missing interactive example');
    if (!results.has(path)) results.set(path, data);
  }
  await page.close();
  console.log(`Checked ${routes.length} routes at ${width}px`);
}

const server = await preview({ server: { host: '127.0.0.1', port: 4371 }, logLevel: 'error' });
let browser;
try {
  browser = await chromium.launch();
  await Promise.all(widths.map(width => inspect(width, browser, server)));
} finally {
  await browser?.close();
  await server.stop();
}
let linkCount = 0;
for (const [path, page] of results) {
  for (const language of ['en', 'fr', 'es', 'x-default']) {
    const target = localize(path, language === 'x-default' ? 'en' : language);
    if (!results.has(target) || normalize(page.alternates[language] ?? 'missing') !== target) {
      errors.add(`${path} missing alternate ${language} → ${target}`);
    }
  }
  const source = results.get(localize(path, 'en'));
  if (source && page.language !== 'en') {
    for (const key of ['headings', 'tables', 'diagrams', 'illustration', 'marks']) {
      if (JSON.stringify(page[key]) !== JSON.stringify(source[key])) errors.add(`${path} mismatch in ${key}`);
    }
    if (page.firstParagraph && page.firstParagraph === source.firstParagraph) errors.add(`${path} English introduction`);
  }
  for (const [href, hash, download, language] of page.links) {
    const target = normalize(href);
    linkCount++;
    if (download) {
      if (!files.includes(href.slice(1))) errors.add(`${path} missing download ${href}`);
      if (language && language !== page.language) errors.add(`${path} wrong download language ${href}`);
      continue;
    }
    if (!results.has(target)) errors.add(`${path} broken link ${target}`);
    else if (hash && !results.get(target).ids.includes(hash)) errors.add(`${path} missing ${target}#${hash}`);
    if (localeOf(target) !== page.language) errors.add(`${path} changes language at ${target}`);
  }
}

if (errors.size) {
  console.error([...errors].join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Verified ${linkCount} internal links across ${results.size} pages.`);
  if (report) {
    const rows = [['Path', 'Language', 'Heading', 'Internal links', 'Comparison tables', 'Example', 'Diagrams', 'Project or topic illustrations', ...widths.map(width => width + 'px')]];
    for (const [path, data] of results) {
      rows.push([path, data.language, data.title, data.links.length, data.tables.length, data.illustration, data.diagrams, data.marks, ...widths.map(() => 'Pass')]);
    }
    writeFileSync(report, rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n') + '\n');
  }
}

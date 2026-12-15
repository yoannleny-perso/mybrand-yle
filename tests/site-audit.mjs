// Run against a fresh build with npm run test:site. Options: --webkit, --report=path.csv.
import { chromium, webkit } from '@playwright/test';
import { preview } from 'astro';
import { readdirSync, writeFileSync } from 'node:fs';

const files = readdirSync('dist', { recursive: true });
const routes = files
  .filter(path => /(^|\/)index\.html$/.test(path))
  .map(path => '/' + path.replace(/index\.html$/, ''))
  .sort();
if (!routes.length) throw new Error('Build the website before running the audit.');

const widths = [1440, 1280, 1024, 820, 768, 390, 320];
const engine = process.argv.includes('--webkit') ? webkit : chromium;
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
      // Wait for the first layout to request its fonts, then for the browser
      // to apply their metrics before comparing text across columns.
      const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
      await frame();
      await document.fonts.ready;
      await frame();
      const all = selector => Array.from(document.querySelectorAll(selector));
      const problems = [];
      const title = document.querySelector('main h1')?.innerText;
      if (!title || all('h1').length !== 1) problems.push('expected one page heading');
      if (document.documentElement.scrollWidth > innerWidth + 1) problems.push('horizontal overflow');
      if (document.querySelector('.language-notice, .english-notice')) problems.push('language fallback');
      const ids = all('[id]').map(node => node.id);
      if (new Set(ids).size !== ids.length) problems.push('duplicate id');
      for (const image of document.images) {
        image.loading = 'eager';
        await image.decode().catch(() => problems.push(`could not load ${image.src}`));
        if (!image.hasAttribute('alt') || !image.naturalWidth) problems.push(`image ${image.src}`);
        if (image.matches('.shot img, .profile img, .article-image img, .case-artifact img')) {
          const box = image.getBoundingClientRect();
          if (!box.width || Math.abs(box.height - box.width * image.naturalHeight / image.naturalWidth) > 1) {
            problems.push(`distorted image ${image.src}`);
          }
        }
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
      // Checking the document alone misses nested scrolling in a narrow column.
      for (const node of all('main *:not(svg *)')) {
        if (node.clientWidth === 0 || node.scrollWidth <= node.clientWidth + 1 || node.matches('input, textarea')) continue;
        if (['auto', 'scroll'].includes(getComputedStyle(node).overflowX)) {
          problems.push(`horizontal scrolling inside ${node.localName}.${node.classList[0] ?? ''}`);
        }
      }
      for (const item of all('main img, main figure, main svg, main table, main pre, main button, main a, main h1, main h2')) {
        const rect = item.getBoundingClientRect();
        if (rect.width && (rect.left < -1 || rect.right > innerWidth + 1)) {
          problems.push(`outside viewport: ${item.localName} ${item.textContent.trim().slice(0, 35)}`);
        }
      }
      const nav = document.querySelector('#global-header > div');
      const opening = document.querySelector('main .cinematic-intro__eyebrow, main .article-frame__eyebrow, main h1');
      if (nav && opening && opening.getBoundingClientRect().top < nav.getBoundingClientRect().bottom) {
        problems.push('fixed navigation covers opening content');
      }
      const edges = nav.getBoundingClientRect();
      for (const section of all('main .wrap:not(.wrap--narrow), .footer-scene > .wrap')) {
        const box = section.getBoundingClientRect();
        if (Math.abs(box.left - edges.left) > 1 || Math.abs(box.right - edges.right) > 1) {
          problems.push('different section and navigation margins');
        }
      }
      const article = document.querySelector('.article-frame .prose-content');
      if (article) {
        const contents = document.querySelector('.article-contents')?.getBoundingClientRect();
        const text = article.getBoundingClientRect();
        if (!contents || Math.abs(text.left - contents.left) > 1 || Math.abs(text.right - contents.right) > 1) {
          problems.push('article navigation and body text have different margins');
        }
      }
      // A shorter box can share its neighbour's bottom edge without overflowing.
      // Compare both edges and the starts of matching text rows after fonts load.
      const checkRows = (selector, parts = []) => {
        for (const group of all(selector)) {
          const items = [...group.children].filter(item => item.offsetWidth);
          for (let i = 1; i < items.length; i++) {
            const prev = items[i - 1], next = items[i];
            const a = prev.getBoundingClientRect(), b = next.getBoundingClientRect();
            if (b.left < a.right - 1 || b.top >= a.bottom) continue; // new row
            if (Math.abs(a.top - b.top) > 1 || Math.abs(a.bottom - b.bottom) > 1) {
              problems.push(`uneven boxes in ${selector} at item ${i + 1}`);
            }
            for (const part of parts) {
              const x = prev.querySelector(part), y = next.querySelector(part);
              if (x && y && Math.abs(x.getBoundingClientRect().top - y.getBoundingClientRect().top) > 1) {
                problems.push(`uneven ${part} in ${selector} at item ${i + 1}`);
              }
            }
          }
        }
      };
      checkRows('.missions ul', ['.tile', '.tile > span:first-child']);
      checkRows('.mission-row__evidence ul, .verdicts, .filter-row, .close-actions, .fit-actions, .recruiter-hero__actions');
      checkRows('.evidence-panel__metrics, .metric-grid, .case-outcomes dl, .facts-scene dl', ['dt', 'dd', 'dd:last-child']);
      checkRows('.decision-trace', ['b', '.decision-trace__step > span']);
      checkRows('.concept-map ol', ['svg', 'strong', 'p']);
      checkRows('.path-grid', ['.path-label', 'h2', '.path-description']);
      checkRows('.evidence-grid', ['strong', 'p', 'span']);
      checkRows('.fit-grid', ['h2', 'ul']);
      checkRows('.diagram-flow .branches');
      const [brief, skills, score] = all('.gallery .shot').map(node => node.getBoundingClientRect());
      if (brief && skills && score && skills.left >= brief.right) {
        if (Math.abs(brief.top - skills.top) > 1 || Math.abs(score.bottom - skills.bottom) > 1) {
          problems.push('uneven Polaris gallery columns');
        }
      }
      for (const list of all('.missions ul')) {
        const tiles = [...list.querySelectorAll('.tile')];
        if (!tiles.length || tiles.length !== list.children.length) problems.push('missing evidence box');
        for (const tile of tiles) {
          const rect = tile.getBoundingClientRect();
          const label = tile.firstElementChild.getBoundingClientRect();
          if (rect.height < 44 || Math.abs(rect.height - tiles[0].getBoundingClientRect().height) > 1) {
            problems.push(`unequal evidence height for ${tile.textContent.trim()}`);
          }
          if (Math.abs((label.top + label.bottom - rect.top - rect.bottom) / 2) > 1) {
            problems.push(`off-centre evidence label ${tile.textContent.trim()}`);
          }
        }
      }
      for (const table of all('main table')) {
        if (!table.getAttribute('aria-label') && !document.getElementById(table.getAttribute('aria-labelledby'))) {
          problems.push('missing comparison name');
        }
        const headings = [...table.tHead.rows[0].cells].map(cell => cell.textContent.trim());
        const stacked = getComputedStyle(table.tBodies[0].rows[0]).display === 'grid';
        if (table.scrollWidth > table.clientWidth + 1) problems.push('comparison too wide');
        for (const row of table.tBodies[0].rows) {
          if (row.cells[0].scope !== 'row' || row.cells.length !== headings.length) problems.push('invalid comparison row');
          for (const [i, cell] of [...row.cells].entries()) {
            const label = cell.querySelector('.column-label[aria-hidden=true]');
            if (!label || label.textContent !== headings[i] || Boolean(label.offsetWidth) !== stacked) {
              problems.push(`missing or misplaced column label: ${headings[i]}`);
            }
            if (cell.scrollWidth > cell.clientWidth + 1) problems.push(`comparison cell overflow: ${headings[i]}`);
          }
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
      for (const canvas of all('.diagram-draw [data-canvas]')) {
        const toggle = canvas.closest('figure').querySelector('[data-enlarge]');
        const diagram = canvas.querySelector(':scope > svg');
        const flow = canvas.querySelector('.diagram-flow');
        if (!diagram || !flow || !toggle) {
          problems.push('incomplete diagram');
          continue;
        }
        const labels = [...diagram.querySelectorAll('text')].map(node => ({
          name: node.textContent.trim(), rect: node.getBoundingClientRect(),
        }));
        const box = diagram.getBoundingClientRect();
        if (Boolean(box.width) === Boolean(flow.offsetWidth)) problems.push('expected one visible diagram layout');
        if (box.width) {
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
        const checkFlow = () => {
          const normalize = text => text.replace(/\s+/g, ' ').trim();
          const text = normalize(flow.innerText);
          for (const { name } of labels) {
            if (!text.includes(normalize(name))) problems.push(`missing responsive diagram label "${name}"`);
          }
          const bounds = canvas.getBoundingClientRect();
          for (const part of flow.querySelectorAll('*')) {
            const rect = part.getBoundingClientRect();
            if (rect.width && (rect.left < bounds.left - 1 || rect.right > bounds.right + 1 ||
              rect.top < bounds.top - 1 || rect.bottom > bounds.bottom + 1)) problems.push('diagram content outside canvas');
          }
          if (canvas.scrollWidth > canvas.clientWidth + 1) problems.push('diagram wider than its column');
        };
        if (flow.offsetWidth) checkFlow();
        const size = parseFloat(getComputedStyle(flow).fontSize);
        toggle.click();
        await frame();
        if (!flow.offsetWidth || parseFloat(getComputedStyle(flow).fontSize) <= size) problems.push('diagram labels did not enlarge');
        checkFlow();
        toggle.click();
      }
      return {
        problems, title, ids, links, alternates, language: document.documentElement.lang,
        canonical: canonical && new URL(canonical.href).pathname,
        headings: all('main .prose-content h2').length,
        tables: all('main table').map(table => [...table.rows].map(row => row.cells.length)),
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
  browser = await engine.launch();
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

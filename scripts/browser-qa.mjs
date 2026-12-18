import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const root = resolve('dist');
const prefix = '/portfolio/';
const types = {
  '.html': 'text/html;charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};
const server = createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (!path.startsWith(prefix)) throw new Error('Invalid base path');
    const absolute = resolve(
      root,
      path.slice(prefix.length) + (path.endsWith('/') ? 'index.html' : ''),
    );
    if (!absolute.startsWith(root + sep)) throw new Error('Invalid file path');
    const bytes = await readFile(absolute);
    res.writeHead(200, { 'Content-Type': types[extname(absolute)] || 'application/octet-stream' });
    res.end(bytes);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + server.address().port + prefix;
const widths = [320, 390, 680, 768, 1024, 1440];
const collections = JSON.parse(await readFile('src/collections.json', 'utf8'));
const pages = [
  '',
  'about/',
  'experience/',
  'work/',
  'work/mealthinker/',
  'work/bachelor-thesis/',
  'contact/',
  'creative/',
  ...collections.map((c) => 'creative/' + c.id + '/'),
];
let browser;
try {
  browser = await chromium.launch({
    ...(process.env.CHROMIUM_EXECUTABLE ? { executablePath: process.env.CHROMIUM_EXECUTABLE } : {}),
    ...(process.env.CHROMIUM_ARGS ? { args: JSON.parse(process.env.CHROMIUM_ARGS) } : {}),
  });
  for (const width of widths) {
    for (const name of [
      ...pages,
      ...(width === 320 || width === 1440
        ? ['fi', 'hu'].flatMap((lang) => pages.map((p) => lang + '/' + p))
        : []),
    ]) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        reducedMotion: 'reduce',
      });
      try {
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', (e) => errors.push(e.message));
        page.on('response', (r) => {
          if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
        });
        await page.goto(base + name);
        await page.evaluate(() => document.fonts.ready);
        const info = await page.evaluate(async () => {
          for (const image of document.images) {
            image.loading = 'eager';
            await image.decode().catch(() => {});
          }
          return {
            scroll: document.documentElement.scrollWidth,
            client: document.documentElement.clientWidth,
            broken: [...document.images]
              .filter((image) => !image.naturalWidth)
              .map((image) => image.src),
            transition: getComputedStyle(document.querySelector('.project-card') || document.body)
              .transitionDuration,
          };
        });
        const label = width + 'px / ' + name;
        assert.ok(info.scroll <= info.client + 1, label + ': horizontal overflow');
        assert.deepEqual(info.broken, [], label + ': broken images');
        assert.deepEqual(errors, [], label + ': browser errors');
        assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1);
        for (const role of ['banner', 'navigation', 'main', 'contentinfo'])
          assert.equal(await page.getByRole(role).count(), 1, label + ': landmark ' + role);
        assert.equal(info.transition, '0s', label + ': reduced motion');
        // Compare keyboard order with the visually ordered header actions.
        const locale = name.startsWith('fi/') ? 'fi' : name.startsWith('hu/') ? 'hu' : 'en';
        assert.equal(await page.locator('html').getAttribute('lang'), locale);
        const labels = {
          en: ['Skip to content', 'Let’s connect', 'About', 'My work', 'Experience'],
          fi: ['Siirry sisältöön', 'Otetaan yhteyttä', 'Minusta', 'Projektini', 'Kokemus'],
          hu: ['Ugrás a tartalomra', 'Kapcsolódjunk', 'Rólam', 'Munkáim', 'Tapasztalat'],
        }[locale];
        const expected =
          width <= 800
            ? [
                labels[0],
                'dorottya.',
                labels[1],
                labels[2],
                labels[3],
                labels[4],
                'English',
                'Suomi',
                'Magyar',
              ]
            : [
                labels[0],
                'dorottya.',
                labels[2],
                labels[3],
                labels[4],
                labels[1],
                'English',
                'Suomi',
                'Magyar',
              ];
        for (const text of expected) {
          await page.keyboard.press('Tab');
          const focused = await page.evaluate(() => ({
            text: document.activeElement?.textContent?.trim(),
            outline: getComputedStyle(document.activeElement).outlineStyle,
          }));
          assert.equal(focused.text, text, label + ': tab order');
          assert.notEqual(focused.outline, 'none', label + ': focus visible');
        }
        // Activate skip link and verify focus moves to main, not merely scrolling.
        await page.reload();
        await page.keyboard.press('Tab');
        await page.keyboard.press('Enter');
        assert.equal(
          await page.evaluate(() => document.activeElement?.id),
          'main',
          label + ': skip link',
        );
        if (width === 320 || width === 1440) {
          const axe = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze();
          assert.deepEqual(
            axe.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
            [],
            label + ': axe violations',
          );
        }
        await page.addStyleTag({ content: 'html {font-size:200% !important}' });
        const enlarged = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          client: document.documentElement.clientWidth,
        }));
        assert.ok(enlarged.scroll <= enlarged.client + 1, label + ': enlarged-text overflow');
        console.log('PASS', label);
      } finally {
        await context.close();
      }
    }
  }
  const routed = await browser.newContext({ viewport: { width: 390, height: 844 } });
  try {
    const page = await routed.newPage();
    await page.goto(base);
    await page.evaluate(() => (window.__routerTest = 'same document'));
    await page.getByRole('link', { name: /MealThinker/ }).click();
    await page.waitForURL('**/work/mealthinker/');
    assert.equal(await page.evaluate(() => window.__routerTest), 'same document');
    await page.waitForFunction(
      () => document.title.includes('MealThinker') && document.activeElement?.id === 'main',
    );
    assert.match(await page.title(), /MealThinker/);
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'main');
    await page.goBack();
    assert.ok(await page.getByRole('heading', { level: 1 }).isVisible());
    await page.goto(base + 'creative/bookstagram/');
    await page.reload();
    assert.ok(await page.getByRole('heading', { name: 'Bookstagram', exact: true }).isVisible());
    await page.getByRole('link', { name: 'Suomi', exact: true }).click();
    await page.waitForURL('**/fi/creative/bookstagram/');
    await page.waitForFunction(() => document.documentElement.lang === 'fi');
    assert.equal(await page.locator('html').getAttribute('lang'), 'fi');
    await page.getByRole('link', { name: 'Magyar', exact: true }).click();
    await page.waitForURL('**/hu/creative/bookstagram/');
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('lang'), 'hu');
    console.log(
      'PASS client routing, language switching, history, focus, title and deep-link reload',
    );
  } finally {
    await routed.close();
  }
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    javaScriptEnabled: false,
  });
  try {
    const page = await context.newPage();
    await page.goto(base);
    await page.getByRole('link', { name: /MealThinker/i }).click();
    assert.ok(page.url().endsWith('work/mealthinker/'));
    assert.ok(await page.getByRole('heading', { name: 'MealThinker', exact: true }).isVisible());
    await page.getByRole('link', { name: 'Let’s connect' }).click();
    assert.ok(page.url().endsWith('contact/'));
    assert.equal(
      await page.getByRole('link', { name: /Send an email/ }).getAttribute('href'),
      'mailto:dorottyaannaszecsko@gmail.com',
    );
    await page.getByRole('link', { name: 'My work' }).click();
    await page.getByRole('link', { name: 'Explore my collections' }).click();
    assert.ok(page.url().endsWith('creative/'));
    for (const c of collections) {
      await page.getByRole('link', { name: new RegExp(c.title) }).click();
      assert.ok(page.url().endsWith('creative/' + c.id + '/'));
      await page.getByRole('link', { name: /Back to creative corner/ }).click();
    }
    await page.getByRole('link', { name: 'Suomi', exact: true }).click();
    assert.ok(page.url().endsWith('fi/creative/'));
    assert.equal(await page.locator('html').getAttribute('lang'), 'fi');
    console.log('PASS: navigation and language switching without JavaScript');
  } finally {
    await context.close();
  }
  console.log(
    10 * pages.length +
      ' responsive page combinations passed, plus ' +
      6 * pages.length +
      ' axe scans and no-JavaScript navigation.',
  );
} finally {
  await browser?.close();
  server.close();
}

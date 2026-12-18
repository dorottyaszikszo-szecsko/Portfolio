import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
const collections = JSON.parse(await readFile('src/collections.json', 'utf8'));
const routes = [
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
const base = new URL('https://example.test/portfolio/');
for (const locale of ['en', 'fi', 'hu'])
  for (const page of routes) {
    const route = (locale === 'en' ? '' : locale + '/') + page;
    test((route || 'home') + ' prerenders and resolves internal links', async () => {
      const html = await readFile('dist/' + route + 'index.html', 'utf8');
      assert.match(html, /<h1[ >]/);
      assert.ok(html.includes('<html lang="' + locale + '"'));
      assert.match(html, /href="#main"/);
      for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
        const url = new URL(value, new URL(route, base));
        if (url.origin !== base.origin) continue;
        assert.ok(url.pathname.startsWith(base.pathname), value + ' escapes Pages subpath');
        const rel = decodeURIComponent(url.pathname.slice(base.pathname.length));
        const file = 'dist/' + rel + (rel === '' || rel.endsWith('/') ? 'index.html' : '');
        await access(file);
        if (url.hash) {
          const target = await readFile(file, 'utf8');
          assert.ok(
            target.includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"'),
            value + ' has missing target',
          );
        }
      }
    });
  }
test('MealThinker independently credits persona and coordination, and shows selected credited team screenshots', async () => {
  const html = await readFile('dist/work/mealthinker/index.html', 'utf8');
  for (const phrase of [
    'informal project management role',
    'facilitated team meetings',
    'both mid-progress reports and the final report',
    'developed collaboratively by Team SHARK',
    'Meet Mikko, 28.',
    'The prototype in action.',
    'What I learned',
  ])
    assert.ok(html.includes(phrase));
  assert.doesNotMatch(html, /<iframe\b|<video\b|figma\.com/);
  assert.equal((html.match(/<img\b/g) || []).length, 3);
  for (const file of ['discover.webp', 'recipe.webp', 'guided-cooking.webp']) {
    assert.ok(html.includes('src="/portfolio/assets/mealthinker/' + file + '"'));
    await access('dist/assets/mealthinker/' + file);
  }
  assert.match(html, /not a released app/);
  const work = await readFile('dist/work/index.html', 'utf8');
  assert.match(work, /href="\/portfolio\/work\/mealthinker\//);
  assert.match(work, /Service design · Team project/);
  assert.doesNotMatch(work, /case study/i);
  assert.match(work.replace(/<!-- -->/g, ''), /Explore MealThinker/);
});
test('contact routes and external links are distinct and accurate', async () => {
  for (const route of routes) {
    const html = await readFile('dist/' + route + 'index.html', 'utf8');
    assert.match(html, /<a[^>]*href="\/portfolio\/contact\/"[^>]*>Let’s connect<\/a>/);
    assert.match(
      html,
      /<a[^>]*href="https:\/\/www\.linkedin\.com\/in\/dorottyaszecsko\/"[^>]*>Connect with me on LinkedIn<\/a>/,
    );
  }
  const contact = await readFile('dist/contact/index.html', 'utf8');
  for (const url of [
    'mailto:dorottyaannaszecsko@gmail.com',
    'https://www.linkedin.com/in/dorottyaszecsko/',
    'https://github.com/dorottyaszikszo-szecsko',
  ])
    assert.ok(contact.includes('href="' + url + '"'));
  assert.doesNotMatch(contact, /tel:|\+358406636676/);
});
test('all creative libraries work before and after original assets are added', async () => {
  const creative = await readFile('dist/creative/index.html', 'utf8');
  for (const c of collections) {
    assert.ok(creative.includes('href="/portfolio/creative/' + c.id + '/"'));
    const gallery = await readFile('dist/creative/' + c.id + '/index.html', 'utf8');
    assert.ok(gallery.includes('href="/portfolio/creative/"'));
    if (!c.images.length) assert.match(gallery, /More to share soon/);
    for (const img of c.images) {
      assert.ok(img.alt.trim());
      assert.ok(gallery.includes('src="/portfolio/assets/' + img.src + '"'));
    }
  }
});
test('legacy links remain accessible and there is a useful 404', async () => {
  for (const page of [
    'about',
    'experience',
    'work',
    'contact',
    'creative',
    'everyday-moments',
    'bookstagram',
    'made-by-me',
  ])
    assert.match(await readFile('dist/' + page + '.html', 'utf8'), /<h1[ >]/);
  assert.match(await readFile('dist/404.html', 'utf8'), /Page not found/);
});

test('localized routes translate content, preserve the current page and keep the original prototype private', async () => {
  const expectations = {
    fi: ['Tutustu Mikkoon, 28 v.', 'Prototyyppi käytännössä.', 'Minun tekemääni'],
    hu: ['Ismerd meg a 28 éves Mikkót.', 'A prototípus működés közben.', 'Saját alkotásaim'],
  };
  for (const locale of ['fi', 'hu']) {
    const meal = await readFile('dist/' + locale + '/work/mealthinker/index.html', 'utf8');
    for (const phrase of expectations[locale].slice(0, 2)) assert.ok(meal.includes(phrase));
    assert.doesNotMatch(meal, /<iframe\b|figma\.com/);
    assert.match(meal, new RegExp('href="/portfolio/' + locale + '/work/"'));
    for (const lang of ['en', 'fi', 'hu']) {
      const prefix = lang === 'en' ? '' : lang + '/';
      assert.ok(meal.includes('href="/portfolio/' + prefix + 'work/mealthinker/"'));
      assert.ok(meal.includes('hreflang="' + lang + '"'));
    }
    const gallery = await readFile('dist/' + locale + '/creative/made-by-me/index.html', 'utf8');
    assert.ok(gallery.includes(expectations[locale][2]));
    assert.match(gallery, /<img[^>]+alt="[^"]+"/);
  }
});

test('all localized documents expose a consistent canonical URL and metadata', async () => {
  const site = 'https://dorottyaszikszo-szecsko.github.io/portfolio/';
  const languages = ['en', 'fi', 'hu'];
  const prefix = (language) => (language === 'en' ? '' : language + '/');

  for (const route of routes) {
    for (const language of languages) {
      const localized = prefix(language) + route;
      const html = await readFile('dist/' + localized + 'index.html', 'utf8');
      assert.ok(html.includes(`<link rel="canonical" href="${site + localized}">`));
      assert.ok(
        html.includes(`<link rel="alternate" hreflang="x-default" href="${site + route}">`),
      );
      for (const alternate of languages) {
        assert.ok(
          html.includes(
            `<link rel="alternate" hreflang="${alternate}" href="${site + prefix(alternate) + route}">`,
          ),
        );
      }
      assert.match(html, /<title>[^<]+ \| Dorottya Szikszó-Szecskó<\/title>/);
      assert.match(html, /<meta\s+name="description"\s+content="[^"]+"/);
    }
  }
});

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import {
  render,
  base,
  routePages,
  legacyPages,
  titles,
  locales,
  localPath,
  translate,
  siteName,
  siteOrigin,
  siteDescription,
} from '../.ssr/entry-server.js';

const outputDirectory = 'dist';
const template = await readFile(`${outputDirectory}/index.html`, 'utf8');
const rootMarker = /<div id="root" data-page="home">\s*<\/div>/;
const siteUrl = siteOrigin + base.replace(/\/$/, '');

if (!rootMarker.test(template)) throw new Error('Missing root');

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function alternateLinks(locale, canonicalPath) {
  if (!canonicalPath) return '';

  const links = locales.map(
    (language) =>
      `<link rel="alternate" hreflang="${language}" href="${siteUrl + localPath(language, canonicalPath)}">`,
  );
  links.push(
    `<link rel="alternate" hreflang="x-default" href="${siteUrl + canonicalPath}">`,
    `<link rel="canonical" href="${siteUrl + localPath(locale, canonicalPath)}">`,
  );
  return links.join('');
}

// Each public route gets a complete HTML document for direct visits on GitHub Pages.
async function writePage({ path, file, title, locale = 'en', canonicalPath }) {
  const pageTitle = escapeHtml(translate(locale, title)) + ' | ' + siteName;
  const description = escapeHtml(translate(locale, siteDescription));
  const html = template
    .replace(rootMarker, () => `<div id="root" data-page="home">${render(path)}</div>`)
    .replace(/<html lang="en"/, `<html lang="${locale}"`)
    .replace(
      /<title>.*?<\/title>/s,
      () => `<title>${pageTitle}</title>${alternateLinks(locale, canonicalPath)}`,
    )
    .replace(
      /(<meta\s+name="description"\s+content=")[^"]*"/,
      (_, prefix) => `${prefix}${description}"`,
    );

  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

for (const [page, path] of Object.entries(routePages)) {
  for (const locale of locales) {
    const route = localPath(locale, path);
    await writePage({
      path: route,
      file: `${outputDirectory}${route}index.html`,
      title: titles[page],
      locale,
      canonicalPath: path,
    });
  }

  // Existing shared .html links must continue to work.
  const legacy = legacyPages[page];
  if (legacy && legacy !== '/index.html') {
    await writePage({
      path: legacy,
      file: outputDirectory + legacy,
      title: titles[page],
      canonicalPath: path,
    });
  }
}

await writePage({
  path: '/not-found/',
  file: `${outputDirectory}/404.html`,
  title: 'Page not found',
});

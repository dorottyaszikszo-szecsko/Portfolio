import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { locales, localPath, translate, type Locale } from '../i18n';
import { base, pageFromPath, routePages, titles } from '../routes';
import { siteName, siteDescription } from '../siteMetadata';

/** Keep document metadata and keyboard focus in sync after client-side navigation. */
export function usePageNavigation(locale: Locale) {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const page = pageFromPath(pathname);
    document.documentElement.lang = locale;
    document.title = `${translate(locale, page ? titles[page] : 'Page not found')} | ${siteName}`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', translate(locale, siteDescription));

    if (!page) return;

    const root = window.location.origin + base.replace(/\/$/, '');
    const canonicalPath = routePages[page];
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', root + localPath(locale, canonicalPath));
    for (const language of locales) {
      document
        .querySelector(`link[rel="alternate"][hreflang="${language}"]`)
        ?.setAttribute('href', root + localPath(language, canonicalPath));
    }
    document
      .querySelector('link[rel="alternate"][hreflang="x-default"]')
      ?.setAttribute('href', root + canonicalPath);
  }, [pathname, locale]);

  useEffect(() => {
    // Don't steal focus on the initial visit, or when using the skip link.
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      // Treat malformed fragments as literal IDs.
    }
    const target = id ? document.getElementById(id) : null;
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus();
      target.scrollIntoView();
    } else {
      document.getElementById('main')?.focus();
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
}

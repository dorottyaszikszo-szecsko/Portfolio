import { locales, localPath, stripLocale } from './i18n';

export const routePages = {
  home: '/',
  about: '/about/',
  experience: '/experience/',
  work: '/work/',
  mealthinker: '/work/mealthinker/',
  thesis: '/work/bachelor-thesis/',
  contact: '/contact/',
  creative: '/creative/',
  'everyday-moments': '/creative/everyday-moments/',
  bookstagram: '/creative/bookstagram/',
  'made-by-me': '/creative/made-by-me/',
  'marketing-events': '/creative/marketing-events/',
} as const;
export type Page = keyof typeof routePages;
export const legacyPages: Partial<Record<Page, string>> = {
  home: '/index.html',
  about: '/about.html',
  experience: '/experience.html',
  work: '/work.html',
  contact: '/contact.html',
  creative: '/creative.html',
  'everyday-moments': '/everyday-moments.html',
  bookstagram: '/bookstagram.html',
  'made-by-me': '/made-by-me.html',
};
export const titles: Record<Page, string> = {
  home: 'Portfolio',
  about: 'About me',
  experience: 'Experience & education',
  work: 'My work',
  mealthinker: 'MealThinker',
  thesis: 'Visual marketing & decision-making',
  contact: 'Contact',
  creative: 'Creative corner',
  'everyday-moments': 'Everyday moments',
  bookstagram: 'Bookstagram',
  'made-by-me': 'Made by me',
  'marketing-events': 'Marketing & events',
};
export const base = import.meta.env.BASE_URL;
export function asset(name: string) {
  return base + 'assets/' + name;
}

// Route paths are also used by the static build and the language switcher.
const pages = Object.keys(routePages) as Page[];

export function pageFromPath(pathname: string): Page | undefined {
  const path = stripLocale(pathname).replace(/\/$/, '');
  return pages.find(
    (page) => routePages[page].replace(/\/$/, '') === path || legacyPages[page] === path,
  );
}

export function getLocalizedRoutes(): { page: Page; path: string }[] {
  return locales.flatMap((locale) =>
    pages.flatMap((page) => {
      const routes = [{ page, path: localPath(locale, routePages[page]) }];
      const legacy = legacyPages[page];
      if (locale === 'en' && legacy) routes.push({ page, path: legacy });
      return routes;
    }),
  );
}

import { createContext, useContext } from 'react';
import messages from './translations.json';
export const locales = ['en', 'fi', 'hu'] as const;
export type Locale = (typeof locales)[number];
export const languageNames: Record<Locale, string> = { en: 'English', fi: 'Suomi', hu: 'Magyar' };
export function localeFromPath(path: string): Locale {
  const segment = path.split('/')[1];
  return segment === 'fi' || segment === 'hu' ? segment : 'en';
}
export function stripLocale(path: string) {
  return path.replace(/^\/(fi|hu)(?=\/|$)/, '') || '/';
}
export function localPath(locale: Locale, path: string) {
  return locale === 'en' ? path : '/' + locale + (path.startsWith('/') ? path : '/' + path);
}
const dictionary = messages as Record<string, { fi: string; hu: string }>;
export function translate(locale: Locale, key: string) {
  return locale === 'en' ? key : (dictionary[key]?.[locale] ?? key);
}
export const I18nContext = createContext<{ locale: Locale; t: (key: string) => string }>({
  locale: 'en',
  t: (key) => key,
});
export const useI18n = () => useContext(I18nContext);

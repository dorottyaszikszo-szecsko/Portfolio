import { Link as RouterLink, useLocation } from 'react-router-dom';
import { useI18n, localPath, locales, languageNames } from '../i18n';
import { routePages, pageFromPath } from '../routes';

export function LanguageSwitcher() {
  const { locale, t } = useI18n();
  const { pathname, search, hash } = useLocation();
  const page = pageFromPath(pathname);
  const currentPath = page ? routePages[page] : routePages.home;

  return (
    <div className="language-switcher" role="group" aria-label={t('Language')}>
      {locales.map((language) => (
        <RouterLink
          key={language}
          lang={language}
          hrefLang={language}
          aria-label={languageNames[language]}
          aria-current={language === locale ? 'true' : undefined}
          to={localPath(language, currentPath) + search + hash}
        >
          {languageNames[language]}
        </RouterLink>
      ))}
    </div>
  );
}

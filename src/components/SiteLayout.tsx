import type { ReactNode } from 'react';
import { useI18n } from '../i18n';
import { routePages as path, type Page } from '../routes';
import { linkedin } from '../content/contact';
import { LocalizedLink } from './LocalizedLink';
import { Button } from './Button';
import { LanguageSwitcher } from './LanguageSwitcher';

function Header({ page }: { page: Page }) {
  const { t } = useI18n();
  return (
    <header className="header">
      <LocalizedLink
        className="wordmark"
        to={path.home}
        aria-label={'dorottya. — ' + t('Dorottya home')}
      >
        dorottya.
      </LocalizedLink>
      <div className="mobile-connect">
        <Button href={path.contact} current={page === 'contact'}>
          {t('Let’s connect')}
        </Button>
      </div>
      <nav aria-label={t('Main navigation')}>
        {(['about', 'work', 'experience'] as const).map((p) => (
          <LocalizedLink
            key={p}
            to={path[p]}
            aria-current={page === p ? 'page' : undefined}
            className={
              p === 'work' &&
              [
                'mealthinker',
                'thesis',
                'creative',
                'everyday-moments',
                'bookstagram',
                'made-by-me',
                'marketing-events',
              ].includes(page)
                ? 'section-current'
                : undefined
            }
          >
            {p === 'about' ? t('About') : p === 'work' ? t('My work') : t('Experience')}
          </LocalizedLink>
        ))}
      </nav>
      <div className="desktop-connect">
        <Button href={path.contact} current={page === 'contact'}>
          {t('Let’s connect')}
        </Button>
      </div>
      <LanguageSwitcher />
    </header>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <div>
        <h2>{t('Let’s make something work better.')}</h2>
        <p>{t('Based in Finland · Open to new opportunities')}</p>
      </div>
      <Button href={linkedin}>{t('Connect with me on LinkedIn')}</Button>
    </footer>
  );
}

export function Layout({ page, children }: { page?: Page; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="site">
      <a className="skip" href="#main">
        {t('Skip to content')}
      </a>
      <Header page={page ?? 'home'} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

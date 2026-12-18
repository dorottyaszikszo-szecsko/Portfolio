import { useI18n } from '../i18n';
import { routePages as path } from '../routes';
import { LocalizedLink } from '../components/LocalizedLink';
import { collections } from '../content/collections';

export function Creative() {
  const { t } = useI18n();
  return (
    <>
      <section>
        <p className="eyebrow small">{t('My creative corner')}</p>
        <h1>{t('A little creativity goes a long way.')}</h1>
        <p className="intro">
          {t(
            'A little corner of my world: everyday moments, bookish content and creative experiments.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('Explore my collections')}</h2>
        <div className="grid-three">
          {collections.map((c) => (
            <LocalizedLink
              className={'collection-card folder ' + c.tone}
              key={c.id}
              to={path[c.id]}
            >
              <h3>{t(c.title)}</h3>
              <p>{t(c.description)}</p>
              <strong>
                {t('Open collection') + ' '}
                <span aria-hidden="true">→</span>
              </strong>
            </LocalizedLink>
          ))}
        </div>
      </section>
      <section className="panel pink">
        <h2>{t('My creative toolkit')}</h2>
        <p>{t('Canva · Figma · Procreate · Lightroom · CapCut')}</p>
      </section>
    </>
  );
}

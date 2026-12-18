import { useI18n } from '../i18n';
import { routePages as path } from '../routes';
import { LocalizedLink } from '../components/LocalizedLink';
import { Button } from '../components/Button';
import { projects, projectPath } from '../content/projects';

export function Work() {
  const { t } = useI18n();
  return (
    <>
      <section>
        <p className="eyebrow">{t('My work')}</p>
        <h1>{t('A few things I’ve worked on.')}</h1>
        <p className="intro">
          {t(
            'A selection of experiences that bring together people, business, creativity and technology. For university team projects, I share what we created together and make my own contributions clear.',
          )}
        </p>
        <div className="grid-two">
          {projects.map((p) => (
            <article id={p.id} className={'panel work-project ' + p.tone} key={p.id}>
              <span>{t(p.category)}</span>
              <h2>{t(p.title)}</h2>
              <p>{t(p.summary)}</p>
              <p>{t(p.detail)}</p>
              <p>
                <strong>{t('Skills put into practice:')}</strong> {t(p.skills)}
              </p>
              {(p.id === 'mealthinker' || p.id === 'thesis') && (
                <LocalizedLink className="text-link" to={projectPath(p.id)}>
                  {t('Explore') + ' '}
                  {t(p.title)} →
                </LocalizedLink>
              )}
            </article>
          ))}
        </div>
      </section>
      <section className="panel pink">
        <h2>{t('My creative corner')}</h2>
        <p>
          {t(
            'A little corner of my world: everyday moments, bookish content and creative experiments.',
          )}
        </p>
        <Button href={path.creative}>{t('Explore my collections')}</Button>
      </section>
    </>
  );
}

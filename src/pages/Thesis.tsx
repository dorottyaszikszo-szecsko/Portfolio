import { useI18n } from '../i18n';
import { routePages as path } from '../routes';
import { LocalizedLink } from '../components/LocalizedLink';

export function Thesis() {
  const { t } = useI18n();
  return (
    <>
      <section>
        <LocalizedLink className="text-link" to={path.work}>
          {t('← Back to my work')}
        </LocalizedLink>
        <p className="eyebrow small">{t('BUSINESS & ANALYTICS · INDIVIDUAL PROJECT')}</p>
        <h1>{t('The Impact of Visual Marketing on Consumer Decision-Making')}</h1>
        <p className="intro">
          {t(
            'My Bachelor’s thesis at Metropolitan University of Budapest explored how visual marketing influences consumer decisions.',
          )}
        </p>
      </section>
      <section className="grid-two">
        <article className="panel pink">
          <h2>{t('My approach')}</h2>
          <p>
            {t(
              'I independently carried out the research analysis using Excel, including pivot tables, calculations, charts and visualisations to explore and communicate patterns in the data.',
            )}
          </p>
        </article>
        <article className="panel green">
          <h2>{t('What I developed')}</h2>
          <p>
            {t(
              'Research, data analysis, analytical thinking and connecting marketing concepts with consumer behaviour.',
            )}
          </p>
        </article>
      </section>
      <section className="panel lilac">
        <h2>{t('Why I’m proud of it')}</h2>
        <p>
          {t(
            'This project brought together the creative and analytical sides of my degree, and gave me the chance to take responsibility for an independent research project from analysis to written presentation.',
          )}
        </p>
      </section>
    </>
  );
}

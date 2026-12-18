import { useI18n } from '../i18n';
import { jobs, skills } from '../content/experience';
import { Stat } from '../components/Stat';

export function Experience() {
  const { t } = useI18n();
  return (
    <>
      <section>
        <p className="eyebrow">{t('Experience & education')}</p>
        <h1>{t('Learning by doing. Growing by taking ownership.')}</h1>
        <p className="intro">
          {t(
            'I’ve worked with people since I was a teenager. From busy events and hospitality to business studies and technology, every step has taught me something about how people, processes and systems work together.',
          )}
        </p>
        <div className="grid-three stats">
          <Stat number={t('25')} label={t('Team members led')} tone="pink" />
          <Stat number={t('15')} label={t('Bars covered in weekly inventory')} tone="green" />
          <Stat number={t('12,000')} label={t('Guests at venue capacity')} tone="lilac" />
        </div>
      </section>
      <section>
        <h2>{t('Where I’ve worked.')}</h2>
        {jobs.map((j) => (
          <article className="job" key={t(j.title)}>
            <div>
              <strong className="eyebrow small">{t(j.date)}</strong>
              <h3>{t(j.title)}</h3>
              <p>{j.company}</p>
              <p className="small">{t(j.tags)}</p>
            </div>
            <div>
              <p>{t(j.desc)}</p>
              <div className={'panel ' + j.tone}>
                <h4>{t(j.story)}</h4>
                <p>{t(j.detail)}</p>
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="panel pink statement">
        <strong className="eyebrow small">{t('My proudest professional moment.')}</strong>
        <h2>{t('I asked for the opportunity at 20.')}</h2>
        <p>
          {t(
            'At Budapest Park, I went from on-call bartender to head bartender, skipping the usual intermediate fixed-staff stage. I asked our operations manager if I could take on the role, and he said yes. Knowing how highly he valued established procedures made that trust mean even more to me.',
          )}
        </p>
        <p>
          {t(
            'It taught me that taking initiative matters, but so does proving through your everyday work that you’re ready for responsibility.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('Where it all began.')}</h2>
        <p>
          {t(
            'My first summer job started at 15. At 16, I worked at McDonald’s alongside school for two years. From 17, I also worked ad hoc as a waiter for an event planning and catering company for around three years, gradually taking on event coordination responsibilities.',
          )}
        </p>
        <p>
          {t(
            'Those years shaped the way I work: show up, learn quickly, be dependable and help wherever you’re needed.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('What I’m learning.')}</h2>
        <div className="education">
          <article className="panel white">
            <strong className="eyebrow small">{t('2026–present')}</strong>
            <h3>{t('MSc, Human-Technology Interaction')}</h3>
            <p>{t('Tampere University')}</p>
            <p className="small">{t('Computing Sciences and Electrical Engineering')}</p>
            <p>
              {t(
                'User research, human-centred design, service design, Python programming, psychology of interaction and accessibility.',
              )}
            </p>
            <hr />
            <strong>{t('A project I’m proud of')}</strong>
            <p>
              {t(
                'MealThinker: a collaborative university project exploring everyday meal decisions. I independently created the primary persona, facilitated meetings and managed the project documentation, including two mid-progress reports and the final report.',
              )}
            </p>
          </article>
          <article className="panel white">
            <strong className="eyebrow small">{t('Graduated July 2025')}</strong>
            <h3>{t('BSc, Economist in Commerce & Marketing')}</h3>
            <p>{t('Metropolitan University of Budapest')}</p>
            <p>{t('Advertising & PR specialization · GPA 4.25 / 5')}</p>
            <p>
              {t(
                'Statistics, finance, business IT, economics, marketing and supply chain management.',
              )}
            </p>
            <hr />
            <strong>{t('A project I’m proud of')}</strong>
            <p>
              {t(
                'Thesis: The Impact of Visual Marketing on Consumer Decision-Making. I independently conducted the research analysis using Excel, pivot tables, calculations and data visualisation.',
              )}
            </p>
          </article>
        </div>
      </section>
      <section>
        <h2>{t('How it all comes together.')}</h2>
        <div className="grid-two">
          {skills.map(([title, desc]) => (
            <article className="panel lilac" key={title}>
              <h3>{t(title)}</h3>
              <p>{t(desc)}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

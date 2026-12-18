import { useI18n } from '../i18n';
import { routePages as path } from '../routes';
import { LocalizedLink } from '../components/LocalizedLink';
import { Button } from '../components/Button';
import { projects } from '../content/projects';
import { ProjectCard } from '../components/ProjectCard';
import { Stat } from '../components/Stat';

export function Home() {
  const { t } = useI18n();
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">{t("Hey, hi, hello, I'm Dorottya!")}</p>
          <h1>{t('People, technology & a little less chaos.')}</h1>
          <p className="intro">
            {t(
              'Business-minded problem solver and Human-Technology Interaction MSc student. I love untangling chaos, helping people, and making everyday things work a little better.',
            )}
          </p>
          <div className="actions">
            <Button href={path.work} primary>
              {t('Explore my work')}
            </Button>
            <Button href={path.about}>{t('Get to know me')}</Button>
          </div>
        </div>
        <aside className="about-preview pink">
          <h2>{t('A little about me.')}</h2>
          <p>
            {t(
              'Hungarian by heart, based in Finland. Curious about AI, creative by nature and happiest when I have something to figure out.',
            )}
          </p>
          <div className="preview-stats">
            <Stat number={t('5+')} label={t('years of experience')} />
            <Stat number={t('25')} label={t('team members led')} />
          </div>
        </aside>
      </section>
      <section>
        <div className="section-heading">
          <h2>{t('Things I’ve worked on.')}</h2>
          <LocalizedLink className="text-link" to={path.work}>
            {t('View all projects')}
          </LocalizedLink>
        </div>
        <div className="grid-three">
          {projects
            .filter((project) => project.id !== 'student-lunch')
            .map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
        </div>
      </section>
    </>
  );
}

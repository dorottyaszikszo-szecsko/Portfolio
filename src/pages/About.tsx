import { useI18n } from '../i18n';
import { routePages as path, asset } from '../routes';
import { Button } from '../components/Button';
import { qualities, timeline } from '../content/about';

export function About() {
  const { t } = useI18n();
  return (
    <>
      <section className="about-hero">
        <div>
          <p className="eyebrow">{t('A little more about me')}</p>
          <h1>
            {t('Kind by nature.')}
            <br />
            {t('Determined by choice.')}
          </h1>
          <p>
            {t(
              'I’m Dorottya, originally from Budapest and now based in Finland. I come from a background in business, marketing and hospitality, and I’m currently studying Human-Technology Interaction at Tampere University.',
            )}
          </p>
          <p>
            {t(
              'I want to bring warmth into the environments I work in. I also want to be someone people can genuinely rely on. I believe kindness and efficiency go hand in hand.',
            )}
          </p>
        </div>
        <img
          className="portrait"
          src={asset('portrait.webp')}
          alt={t('Dorottya smiling in a black blazer at a desk')}
        />
      </section>
      <section>
        <h2>{t('What makes me, me.')}</h2>
        <div className="grid-two">
          {qualities.map(([title, desc, tone]) => (
            <article key={title} className={'panel ' + tone}>
              <h3>{t(title)}</h3>
              <p>{t(desc)}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="panel pink statement">
        <h2>{t('I always find a way forward.')}</h2>
        <p>
          {t(
            'If I make a mistake, I’ll learn from it and make things right. If something goes sideways, I’ll figure it out. I might not take the shortest or easiest route, but when I set my mind to something, I’ll get there. Looking back, I’m proud not only of where I ended up, but of the entire journey that got me there.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('The journey so far.')}</h2>
        {timeline.map(([date, title, desc]) => (
          <article className="timeline-row" key={date}>
            <strong>{t(date)}</strong>
            <div>
              <h3>{t(title)}</h3>
              <p>{t(desc)}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="beyond">
        <img
          src={asset('casual.webp')}
          alt={t('Dorottya in glasses and a bright green sweater')}
          loading="lazy"
        />
        <div>
          <h2>{t('Beyond work.')}</h2>
          <p>
            {t(
              'When I’m not studying or working on something new, you’ll find me with a book, experimenting with creative tools or baking something for the people around me.',
            )}
          </p>
          <dl>
            <dt>{t('Books & storytelling')}</dt>
            <dd>{t('Reading, Bookstagram and writing.')}</dd>
            <dt>{t('Creative side')}</dt>
            <dd>{t('Everyday phone snapshots, digital art, design and video editing.')}</dd>
            <dt>{t('Curiosity & play')}</dt>
            <dd>{t('AI, robotics, emerging technology and mobile games.')}</dd>
          </dl>
          <Button href={path.creative}>{t('Explore my creative corner')}</Button>
        </div>
      </section>
    </>
  );
}

import { useI18n } from '../i18n';
import { routePages as path, asset } from '../routes';
import { LocalizedLink } from '../components/LocalizedLink';
import { mealThinkerProject, mealThinkerSteps, mealThinkerScreens } from '../content/projects';

export function MealThinker() {
  const { t } = useI18n();
  return (
    <>
      <section>
        <LocalizedLink className="text-link" to={path.work}>
          {t('← Back to my work')}
        </LocalizedLink>
        <p className="eyebrow small">{t('UX/UI DESIGN · UNIVERSITY PROJECT')}</p>
        <h1>{t('MealThinker')}</h1>
        <h2 className="project-subtitle">
          {t('Less time wondering what to eat. More time enjoying it.')}
        </h2>
        <p className="intro">
          {t(
            'A meal companion designed to reduce everyday decision fatigue, from choosing what to eat to actually getting dinner on the table.',
          )}
        </p>
        <p className="small eyebrow">
          {t('Tampere University · Human-Centred Design · Team SHARK · 2026')}
        </p>
      </section>
      <section className="grid-two">
        <article>
          <h2>{t('The challenge')}</h2>
          <p>
            {t(
              'Deciding what to eat can become surprisingly exhausting. Budget, preferences, allergies, ingredients, time and the temptation to order in all compete for attention. We wanted to make that decision simpler without taking the choice away from the user.',
            )}
          </p>
        </article>
        <article>
          <h2>{t('My role')}</h2>
          <p>{t(mealThinkerProject.detail)}</p>
        </article>
      </section>
      <section className="panel pink">
        <p className="eyebrow small">{t('MY INDIVIDUAL CONTRIBUTION')}</p>
        <h2>{t('Meet Mikko, 28.')}</h2>
        <p>
          {t(
            'Mikko works full-time, goes to the gym, has basic cooking skills and balances cooking, ordering in and eating out. He has a peanut allergy and wants meals that suit his time, budget and preferences.',
          )}
        </p>
        <div className="grid-two">
          <div>
            <h3>{t('What Mikko needs')}</h3>
            <ul>
              <li>{t('Less browsing and decision fatigue')}</li>
              <li>{t('Simple recipes using familiar ingredients')}</li>
              <li>{t('Clear allergen information')}</li>
              <li>{t('Flexible choices that fit the moment')}</li>
            </ul>
          </div>
          <div>
            <h3>{t('How we responded')}</h3>
            <ul>
              <li>{t('One relevant suggestion at a time')}</li>
              <li>{t('Reasons why a meal fits his preferences')}</li>
              <li>{t('Ingredient and allergen information')}</li>
              <li>{t('Cook, order in or eat out options')}</li>
            </ul>
          </div>
        </div>
      </section>
      <section>
        <h2>{t('From “what should I eat?” to dinner.')}</h2>
        <div className="grid-three">
          {mealThinkerSteps.map(([title, desc, tone]) => (
            <article className={'panel ' + tone} key={title}>
              <h3>{t(title)}</h3>
              <p>{t(desc)}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="prototype-section" aria-labelledby="prototype-heading">
        <p className="eyebrow small">{t('TEAM SHARK · COLLABORATIVE DESIGN')}</p>
        <h2 id="prototype-heading">{t('The prototype in action.')}</h2>
        <p>
          {t(
            'Selected screens from our interactive Figma prototype, showing how the experience adapts to discovering a meal, reviewing a recipe and cooking on a larger screen. These are team-created designs from our university project, not a released app.',
          )}
        </p>
        <div className="prototype-gallery">
          {mealThinkerScreens.map((screen) => (
            <figure
              key={screen.file}
              className={screen.width > screen.height ? 'prototype-tablet' : 'prototype-phone'}
            >
              <div className="prototype-image">
                <img
                  src={asset('mealthinker/' + screen.file)}
                  width={screen.width}
                  height={screen.height}
                  alt={t(screen.alt)}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption>
                <strong>{t(screen.title)}</strong>
                <p>{t(screen.desc)}</p>
                <a
                  className="text-link prototype-detail-link"
                  href={asset('mealthinker/' + screen.file)}
                  aria-label={t('View full size') + ': ' + t(screen.title) + t(' screenshot')}
                >
                  {t('View full size')}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section>
        <h2>{t('How we got there.')}</h2>
        <p>
          {t(
            'We shaped the concept around everyday needs, developed a persona and design goals, mapped the tasks and built an interactive prototype in Figma. The design evolved into a meal companion rather than just a meal suggestion tool.',
          )}
        </p>
        <article className="panel pink">
          <h3>{t('A little nudge, not a lecture.')}</h3>
          <p>
            {t(
              'I suggested encouraging users to cook with ingredients they already have while still respecting their freedom to order food. The idea was to promote more sustainable choices without making the experience feel restrictive.',
            )}
          </p>
        </article>
      </section>
      <section className="grid-two">
        <article>
          <h2>{t('What we achieved')}</h2>
          <p>
            {t(
              'We brought the concept to a detailed interactive prototype for both iPhone and iPad, adapting the experience to different contexts. It was one of the projects I felt proudest of because we turned our ideas into something that felt close to a real product.',
            )}
          </p>
        </article>
        <article>
          <h2>{t('What I learned')}</h2>
          <p>
            {t(
              'Good design is about reducing friction, not adding features for the sake of it. I also learned how much I enjoy facilitating collaboration, making sense of messy ideas and turning them into something tangible.',
            )}
          </p>
        </article>
      </section>
    </>
  );
}

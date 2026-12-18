import { useI18n } from '../i18n';
import { contactLinks } from '../content/contact';

export function Contact() {
  const { t } = useI18n();
  return (
    <>
      <section>
        <h1>{t('Let’s connect')}</h1>
        <p className="intro contact-intro">
          {t(
            'Have an opportunity, a question, or just want to say hi? I’d genuinely love to hear from you.',
          )}
        </p>
      </section>
      <section aria-label={t('Contact details')} className="grid-three">
        {contactLinks.map((c) => (
          <a href={c.href} className={'collection-card ' + c.tone} key={c.title}>
            <h2>{t(c.title)}</h2>
            <p className="contact-address">{c.address}</p>
            <strong>
              {t(c.action)} <span aria-hidden="true">↗</span>
            </strong>
          </a>
        ))}
      </section>
      <section className="panel pink">
        <h2>{t('Based in Finland, open to new opportunities.')}</h2>
        <p>{t('I’m always happy to meet new people and talk about how we could work together.')}</p>
      </section>
    </>
  );
}

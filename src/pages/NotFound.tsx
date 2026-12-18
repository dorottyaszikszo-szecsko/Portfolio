import { useI18n } from '../i18n';
import { routePages as path } from '../routes';
import { Button } from '../components/Button';

export function NotFound() {
  const { t } = useI18n();
  return (
    <section>
      <h1>{t('Page not found')}</h1>
      <p>{t('Let’s get you back on track.')}</p>
      <Button href={path.home} primary>
        {t('Back to home')}
      </Button>
    </section>
  );
}

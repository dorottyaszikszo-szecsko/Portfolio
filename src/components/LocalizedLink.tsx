import { Link as RouterLink, type LinkProps } from 'react-router-dom';
import { useI18n, localPath } from '../i18n';

export function LocalizedLink(props: LinkProps) {
  const { locale } = useI18n();
  return (
    <RouterLink
      {...props}
      to={
        typeof props.to === 'string' && props.to.startsWith('/')
          ? localPath(locale, props.to)
          : props.to
      }
    />
  );
}

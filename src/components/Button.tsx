import type { ReactNode } from 'react';
import { LocalizedLink } from './LocalizedLink';

export function Button({
  href,
  children,
  primary = false,
  current = false,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
  current?: boolean;
}) {
  const props = {
    className: 'button' + (primary ? ' primary' : ''),
    'aria-current': current ? ('page' as const) : undefined,
  };
  return href.startsWith('/') ? (
    <LocalizedLink {...props} to={href}>
      {children}
    </LocalizedLink>
  ) : (
    <a {...props} href={href}>
      {children}
    </a>
  );
}

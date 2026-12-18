import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { base, routePages, legacyPages, titles } from './routes';
export { base, routePages, legacyPages, titles };
export function render(path: string) {
  return renderToString(
    <StaticRouter basename={base} location={base.replace(/\/$/, '') + path}>
      <App />
    </StaticRouter>,
  );
}
export { locales, localPath, translate } from './i18n';
export { siteName, siteOrigin, siteDescription } from './siteMetadata';

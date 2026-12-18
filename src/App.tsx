import type { ReactNode } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { I18nContext, localeFromPath, translate } from './i18n';
import { getLocalizedRoutes, type Page } from './routes';
import { usePageNavigation } from './hooks/usePageNavigation';
import { Layout } from './components/SiteLayout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Experience } from './pages/Experience';
import { Work } from './pages/Work';
import { Contact } from './pages/Contact';
import { Creative } from './pages/Creative';
import { Gallery } from './pages/Gallery';
import { MealThinker } from './pages/MealThinker';
import { Thesis } from './pages/Thesis';
import { NotFound } from './pages/NotFound';

// All languages share the same page components and layout.
const screens: Record<Page, ReactNode> = {
  home: <Home />,
  about: <About />,
  experience: <Experience />,
  work: <Work />,
  mealthinker: <MealThinker />,
  thesis: <Thesis />,
  contact: <Contact />,
  creative: <Creative />,
  'everyday-moments': <Gallery id="everyday-moments" />,
  bookstagram: <Gallery id="bookstagram" />,
  'made-by-me': <Gallery id="made-by-me" />,
  'marketing-events': <Gallery id="marketing-events" />,
};

const routes = getLocalizedRoutes();

export default function App() {
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  usePageNavigation(locale);

  return (
    <I18nContext.Provider value={{ locale, t: (key) => translate(locale, key) }}>
      <Routes>
        {routes.map(({ page, path }) => (
          <Route key={path} path={path} element={<Layout page={page}>{screens[page]}</Layout>} />
        ))}
        <Route
          path="*"
          element={
            <Layout>
              <NotFound />
            </Layout>
          }
        />
      </Routes>
    </I18nContext.Provider>
  );
}

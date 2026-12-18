import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { base } from './routes';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/frank-ruhl-libre';
import './style.css';
const root = document.getElementById('root');
if (!root) throw new Error('Missing application root');
const app = (
  <BrowserRouter basename={base}>
    <App />
  </BrowserRouter>
);
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

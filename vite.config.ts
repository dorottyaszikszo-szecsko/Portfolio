import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import collections from './src/collections.json';
const galleries=Object.fromEntries(collections.filter(c=>c.images.length>0).map(c=>[c.id,c.id+'.html']));
export default defineConfig({base:'./',plugins:[react()],build:{rollupOptions:{input:{home:'index.html',about:'about.html',experience:'experience.html',work:'work.html',contact:'contact.html',creative:'creative.html',...galleries}}}});

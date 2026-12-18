import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this project at /portfolio/. Set PORTFOLIO_BASE=/ for a custom domain.
const base = process.env.PORTFOLIO_BASE || '/portfolio/';
export default defineConfig({ base, plugins: [react()] });

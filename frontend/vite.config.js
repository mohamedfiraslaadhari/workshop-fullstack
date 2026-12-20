import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './tests/setup.js',
    css: false,
    // Les tests Playwright (e2e) ont leur propre lanceur : Vitest doit les ignorer
    exclude: ['e2e/**', 'node_modules/**'],
  },
});
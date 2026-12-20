import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  workers: 1, // un seul test à la fois : ils partagent le même backend
  timeout: 30000, // durée maximale d'un test
  expect: {
    timeout: 15000, // durée d'attente d'un expect (le premier chargement de Vite est lent)
  },
  use: {
    baseURL: 'http://localhost:5173',
    headless: true,
    screenshot: 'only-on-failure',
  },
  webServer: [
    {
      // Le backend, lancé depuis le dossier voisin
      command: 'npm run dev',
      cwd: '../backend',
      url: 'http://localhost:4000/api/health',
      reuseExistingServer: true,
      timeout: 120000,
    },
    {
      // Le frontend
      command: 'npm run dev -- --port 5173 --strictPort',
      url: 'http://localhost:5173',
      reuseExistingServer: true,
      timeout: 120000,
    },
  ],
});
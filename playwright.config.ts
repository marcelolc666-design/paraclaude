import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://localhost:4321' },
  webServer: { command: 'npm run build && npm run preview -- --ignore-lock', url: 'http://localhost:4321', reuseExistingServer: false },
  projects: [
    { name: 'celular', use: { viewport: { width: 360, height: 740 } } },
    { name: 'computador', use: { viewport: { width: 1280, height: 850 } } },
  ],
});

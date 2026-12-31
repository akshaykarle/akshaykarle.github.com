import { defineConfig, devices } from '@playwright/test';

const ci = !!process.env.CI;

export default defineConfig({
  testDir: 'tests',
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  reporter: ci ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://localhost:4321', trace: 'on-first-retry' },
  projects: [
    { name: 'chrome', use: devices['Desktop Chrome'] },
    { name: 'firefox', use: devices['Desktop Firefox'] },
    { name: 'safari', use: devices['Desktop Safari'] },
    { name: 'android phone', use: devices['Pixel 7'] },
    { name: 'iphone', use: devices['iPhone 15'] },
    { name: 'ipad', use: devices['iPad (gen 7)'] },
  ],
  webServer: [
    // The site exactly as it will be published
    { command: 'npx astro preview --ignore-lock --port 4321', url: 'http://localhost:4321' },
    // The same site with drafts, for the interactive example
    {
      command: 'npx astro preview --ignore-lock --port 4322 --outDir dist-drafts',
      url: 'http://localhost:4322',
    },
  ],
});

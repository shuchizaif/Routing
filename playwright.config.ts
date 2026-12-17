import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load .env file
dotenv.config();

console.log('rmsLoginUrl =', process.env.rmsLoginUrl);

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: [['html', { open: 'never', outputFolder: 'playwright-report' }]],

  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },

  use: {
    actionTimeout: 20_000,
    navigationTimeout: 45_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: !!process.env.CI,
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
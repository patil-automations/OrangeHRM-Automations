
import 'dotenv/config';
import { defineConfig } from '@playwright/test';
import { AUTH_STATE_PATH } from './fixtures/pageFixtures.js';

const baseURL = process.env.BASE_URL;

if (!baseURL) {
  throw new Error('BASE_URL is missing in the .env file');
}

export default defineConfig({
  testDir: './tests',

  timeout: 120_000,

  expect: {
    timeout: 10_000,
  },

  fullyParallel: false,
  workers: 1,
  retries: 1,

  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'playwright-report',
      open: 'never',
    }],
  ],

  use: {
    baseURL,
    headless: false,
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    launchOptions: {
      slowMo: 2500,
    },
  },

  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.js/,
    },
    {
      name: 'chromium',
      dependencies: ['setup'],
      testIgnore: /auth\.setup\.js/,
      use: {
        browserName: 'chromium',
        storageState: AUTH_STATE_PATH,
      },
    },
  ],
});


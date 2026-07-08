import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const UI_BASE_URL = process.env.UI_BASE_URL ?? 'https://demo.realworld.show';
const API_BASE_URL = process.env.API_BASE_URL ?? 'https://api.realworld.show/api';
const isCI = !!process.env.CI;

const apiSpecs = /tests\/(api|contract|security|boundary|pact|email)\/.*\.spec\.ts|tests\/performance\/api-.*\.spec\.ts/;
const dbSpecs = /tests\/db\/.*\.spec\.ts/;
const browserSpecs = /tests\/(ui|integration|mocks|accessibility|visual|resilience|responsive|components|i18n)\/.*\.spec\.ts|tests\/performance\/(core-web-vitals|frontend-performance).*\.spec\.ts/;

const reporter: any = isCI
  ? [['github'], ['html', { open: 'never', outputFolder: 'playwright-report' }]]
  : [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]];

if (process.env.ALLURE === 'true') {
  reporter.push(['allure-playwright', { outputFolder: 'allure-results' }]);
}

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : undefined,
  reporter,
  use: {
    baseURL: UI_BASE_URL,
    actionTimeout: 12_000,
    navigationTimeout: 30_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  metadata: {
    uiBaseUrl: UI_BASE_URL,
    apiBaseUrl: API_BASE_URL,
    dbEnabled: Boolean(process.env.DB_URL),
  },
  projects: [
    {
      name: 'api',
      testMatch: apiSpecs,
      use: {
        baseURL: API_BASE_URL,
      },
    },
    {
      name: 'db',
      testMatch: dbSpecs,
      use: {
        baseURL: API_BASE_URL,
      },
    },
    {
      name: 'chromium',
      testMatch: browserSpecs,
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'firefox',
      testMatch: /tests\/ui\/.*\.spec\.ts/,
      use: {
        ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'webkit',
      testMatch: /tests\/ui\/.*\.spec\.ts/,
      use: {
        ...devices['Desktop Safari'],
      },
    },
    {
      name: 'mobile-chrome',
      testMatch: /tests\/(ui|responsive|i18n)\/.*\.spec\.ts/,
      use: {
        ...devices['Pixel 5'],
      },
    },
    {
      name: 'mobile-safari',
      testMatch: /tests\/responsive\/.*\.spec\.ts/,
      use: {
        ...devices['iPhone 13'],
      },
    },
  ],
});


// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */

export default defineConfig({
  testDir: './tests',

  retries: 1,
  timeout: 31000,

  expect: {
    timeout: 10000,
  },

  reporter: 'html',

  use: {
    // Headless in GitHub Actions, headed locally
    headless: process.env.CI ? true : false,

    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chrome',
      use: {
        ...devices['Desktop Chrome'],
        browserName: 'chromium',
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        browserName: 'firefox',
      },
    },
    {
      name: 'edge',
      use: {
        ...devices['Desktop Chrome'],
        browserName: 'chromium',
        channel: 'msedge',
      },
    },
    {
      name: 'safari',
      use: {
        ...devices['Desktop Safari'],
        browserName: 'webkit',
      },
    },
  ],
});
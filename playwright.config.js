// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load BASE_URL (and any other settings) from the .env file
dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // Two reports: Playwright's HTML report + raw results for Allure
  reporter: [
    ['html'],
    ['allure-playwright'],
  ],

  use: {
    // Site address comes from .env, never hardcoded
    baseURL: process.env.BASE_URL,

    // Evidence for every test, attached to the Allure report
    screenshot: 'on',
    video: 'on',
    trace: 'on',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Firefox and WebKit are switched off for submission.
    // Uncomment to run cross-browser.
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});
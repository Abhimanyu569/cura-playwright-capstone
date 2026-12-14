import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { AppointmentPage } from '../pages/AppointmentPage.js';
import { ConfirmationPage } from '../pages/ConfirmationPage.js';
import { HistoryPage } from '../pages/HistoryPage.js';
import { SideMenu } from '../pages/SideMenu.js';
import { getTestData } from '../utils/testDataReader.js';
import { loginAsValidUser } from '../utils/loginHelper.js';
import { captureScreenshotOnFailure } from '../utils/screenshotHelper.js';

export const test = base.extend({
  // Test data from the JSON file
  testData: async ({}, use) => {
    await use(getTestData());
  },

  // Page objects, built automatically for any test that asks for them
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  appointmentPage: async ({ page }, use) => {
    await use(new AppointmentPage(page));
  },
  confirmationPage: async ({ page }, use) => {
    await use(new ConfirmationPage(page));
  },
  historyPage: async ({ page }, use) => {
    await use(new HistoryPage(page));
  },
  sideMenu: async ({ page }, use) => {
    await use(new SideMenu(page));
  },

  // A page that is already logged in
  loggedInPage: async ({ page }, use) => {
    await loginAsValidUser(page);
    await use(page);
  },

  // Runs automatically for EVERY test: screenshot into screenshots/ if it failed
  screenshotOnFailure: [
    async ({ page }, use, testInfo) => {
      await use();
      await captureScreenshotOnFailure(page, testInfo);
    },
    { auto: true },
  ],
});

export { expect };
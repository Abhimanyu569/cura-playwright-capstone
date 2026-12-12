import { test, expect } from '@playwright/test';
import fs from 'fs';
import { LoginPage } from '../pages/LoginPage.js';
import { AppointmentPage } from '../pages/AppointmentPage.js';

const testData = JSON.parse(fs.readFileSync('./test-data/testData.json', 'utf-8'));

test.describe('Login', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('valid login takes user to the appointment page', async ({ page }) => {
    const { username, password } = testData.validUser;
    await loginPage.login(username, password);
    await expect(page).toHaveURL(/#appointment/);
    await expect(new AppointmentPage(page).heading).toBeVisible();
  });

  for (const data of testData.invalidLogins) {
    test(`${data.case} shows an error message`, async () => {
      await loginPage.login(data.username, data.password);
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toHaveText(testData.messages.loginFailed);
    });
  }
});
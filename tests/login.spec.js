import { test, expect } from '../fixtures/fixtures.js';
import { getTestData } from '../utils/testDataReader.js';

const testData = getTestData();   // needed at the top: the loop below runs before any fixture exists

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('valid login takes user to the appointment page', async ({ page, loginPage, appointmentPage }) => {
    const { username, password } = testData.validUser;
    await loginPage.login(username, password);
    await expect(page).toHaveURL(/#appointment/);
    await expect(appointmentPage.heading).toBeVisible();
  });

  for (const data of testData.invalidLogins) {
    test(`${data.case} shows an error message`, async ({ loginPage }) => {
      await loginPage.login(data.username, data.password);
      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toHaveText(testData.messages.loginFailed);
    });
  }
});
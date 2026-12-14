import { test, expect } from '../fixtures/fixtures.js';

test.describe('Home page', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('home page loads with correct title and heading', async ({ page, homePage }) => {
    await expect(page).toHaveTitle('CURA Healthcare Service');
    await expect(homePage.heading).toBeVisible();
  });

  test('Make Appointment takes a logged-out user to the login page', async ({ page, homePage }) => {
    await homePage.clickMakeAppointment();
    await expect(page).toHaveURL(/#login/);
  });
});
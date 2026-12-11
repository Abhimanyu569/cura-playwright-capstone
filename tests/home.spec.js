import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';

test.describe('Home page', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('home page loads with correct title and heading', async ({ page }) => {
    await expect(page).toHaveTitle('CURA Healthcare Service');
    await expect(homePage.heading).toBeVisible();
  });

  test('Make Appointment takes a logged-out user to the login page', async ({ page }) => {
    await homePage.clickMakeAppointment();
    await expect(page).toHaveURL(/#login/);
  });
});
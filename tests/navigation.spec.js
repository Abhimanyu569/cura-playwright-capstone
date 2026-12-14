import { test, expect } from '../fixtures/fixtures.js';

test('logout ends the session', async ({ loggedInPage, page, homePage, sideMenu }) => {
  await expect(page).toHaveURL(/#appointment/);

  await sideMenu.logout();
  await expect(homePage.heading).toBeVisible();

  await homePage.clickMakeAppointment();
  await expect(page).toHaveURL(/#login/);
});
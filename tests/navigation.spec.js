
import { test, expect } from '@playwright/test';
import fs from 'fs';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import { SideMenu } from '../pages/SideMenu.js';

const testData = JSON.parse(fs.readFileSync('./test-data/testData.json', 'utf-8'));

test('logout ends the session', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);
  const sideMenu = new SideMenu(page);

  await loginPage.goto();
  await loginPage.login(testData.validUser.username, testData.validUser.password);
  await expect(page).toHaveURL(/#appointment/);

  await sideMenu.logout();
  await expect(homePage.heading).toBeVisible();

  await homePage.clickMakeAppointment();
  await expect(page).toHaveURL(/#login/);
});
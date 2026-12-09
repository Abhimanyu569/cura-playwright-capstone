import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test('valid login takes user to the appointment page', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login("John Doe", "ThisIsNotAPassword");

  await expect(page).toHaveURL(/#appointment/);
});// ---------- Test 2: wrong password (NEW, add this) ----------
test('invalid password shows an error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('John Doe', 'WrongPassword123');
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toHaveText('Login failed! Please ensure the username and password are valid.');
});

// ---------- Test 3: wrong username (NEW, add this) ----------
test('invalid username shows an error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('Wrong User', 'ThisIsNotAPassword');
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toHaveText('Login failed! Please ensure the username and password are valid.');
});

// ---------- Test 4: both empty (NEW, add this) ----------
test('empty username and password shows an error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('', '');
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toHaveText('Login failed! Please ensure the username and password are valid.');
});
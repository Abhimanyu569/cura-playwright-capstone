import { test, expect } from '@playwright/test';
import fs from 'fs';
import { LoginPage } from '../pages/LoginPage.js';
import { AppointmentPage } from '../pages/AppointmentPage.js';
import { ConfirmationPage } from '../pages/ConfirmationPage.js';
import { SideMenu } from '../pages/SideMenu.js';
import { HistoryPage } from '../pages/HistoryPage.js';

const testData = JSON.parse(fs.readFileSync('./test-data/testData.json', 'utf-8'));

test('booked appointment appears on the History page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const appointmentPage = new AppointmentPage(page);
  const confirmationPage = new ConfirmationPage(page);
  const sideMenu = new SideMenu(page);
  const historyPage = new HistoryPage(page);
  const appt = testData.appointment;

  await loginPage.goto();
  await loginPage.login(testData.validUser.username, testData.validUser.password);
  await appointmentPage.bookAppointment(appt);
  await expect(confirmationPage.heading).toBeVisible();

  await sideMenu.goToHistory();

  await expect(historyPage.heading).toBeVisible();
  await expect(historyPage.visitDate).toHaveText(appt.visitDate);
  await expect(historyPage.facility).toHaveText(appt.facility);
  await expect(historyPage.program).toHaveText(appt.program);
  await expect(historyPage.comment).toHaveText(appt.comment);
});
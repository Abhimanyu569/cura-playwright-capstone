import { test, expect } from '@playwright/test';
import fs from 'fs';
import { LoginPage } from '../pages/LoginPage.js';
import { AppointmentPage } from '../pages/AppointmentPage.js';
import { ConfirmationPage } from '../pages/ConfirmationPage.js';

const testData = JSON.parse(fs.readFileSync('./test-data/testData.json', 'utf-8'));

test.describe('Make Appointment', () => {
  let appointmentPage;
  let confirmationPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    appointmentPage = new AppointmentPage(page);
    confirmationPage = new ConfirmationPage(page);

    await loginPage.goto();
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await expect(appointmentPage.heading).toBeVisible();
  });

  test('booking with all fields shows every value on the confirmation page', async () => {
    const appt = testData.appointment;
    await appointmentPage.bookAppointment(appt);

    await expect(confirmationPage.heading).toBeVisible();
    await expect(confirmationPage.facility).toHaveText(appt.facility);
    await expect(confirmationPage.readmission).toHaveText('Yes');
    await expect(confirmationPage.program).toHaveText(appt.program);
    await expect(confirmationPage.visitDate).toHaveText(appt.visitDate);
    await expect(confirmationPage.comment).toHaveText(appt.comment);
  });

  for (const facility of testData.facilities) {
    test(`booking at ${facility} shows that facility on confirmation`, async () => {
      await appointmentPage.bookAppointment({ ...testData.appointment, facility });
      await expect(confirmationPage.facility).toHaveText(facility);
    });
  }

  for (const program of testData.programs) {
    test(`booking with ${program} program shows that program on confirmation`, async () => {
      await appointmentPage.bookAppointment({ ...testData.appointment, program });
      await expect(confirmationPage.program).toHaveText(program);
    });
  }

  test('booking without readmission shows No on confirmation', async () => {
    await appointmentPage.bookAppointment({ ...testData.appointment, readmission: false });
    await expect(confirmationPage.readmission).toHaveText('No');
  });

  test('booking without a visit date is blocked', async ({ page }) => {
    await appointmentPage.bookAppointment({ ...testData.appointment, visitDate: '' });
    await expect(page).toHaveURL(/#appointment/);
    await expect(confirmationPage.heading).not.toBeVisible();
  });
});
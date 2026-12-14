import { test, expect } from '../fixtures/fixtures.js';

test('booked appointment appears on the History page', async ({
  loggedInPage, testData, appointmentPage, confirmationPage, sideMenu, historyPage,
}) => {
  const appt = testData.appointment;

  await appointmentPage.bookAppointment(appt);
  await expect(confirmationPage.heading).toBeVisible();

  await sideMenu.goToHistory();

  await expect(historyPage.heading).toBeVisible();
  await expect(historyPage.visitDate).toHaveText(appt.visitDate);
  await expect(historyPage.facility).toHaveText(appt.facility);
  await expect(historyPage.program).toHaveText(appt.program);
  await expect(historyPage.comment).toHaveText(appt.comment);
});
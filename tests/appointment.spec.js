import { test, expect } from '../fixtures/fixtures.js';
import { getTestData } from '../utils/testDataReader.js';

const testData = getTestData();

test.describe('Make Appointment', () => {
  test.beforeEach(async ({ loggedInPage, appointmentPage }) => {
    await expect(appointmentPage.heading).toBeVisible();
  });

  test('booking with all fields shows every value on the confirmation page', async ({ appointmentPage, confirmationPage }) => {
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
    test(`booking at ${facility} shows that facility on confirmation`, async ({ appointmentPage, confirmationPage }) => {
      await appointmentPage.bookAppointment({ ...testData.appointment, facility });
      await expect(confirmationPage.facility).toHaveText(facility);
    });
  }

  for (const program of testData.programs) {
    test(`booking with ${program} program shows that program on confirmation`, async ({ appointmentPage, confirmationPage }) => {
      await appointmentPage.bookAppointment({ ...testData.appointment, program });
      await expect(confirmationPage.program).toHaveText(program);
    });
  }

  test('booking without readmission shows No on confirmation', async ({ appointmentPage, confirmationPage }) => {
    await appointmentPage.bookAppointment({ ...testData.appointment, readmission: false });
    await expect(confirmationPage.readmission).toHaveText('No');
  });

  test('booking without a visit date is blocked', async ({ page, appointmentPage, confirmationPage }) => {
    await appointmentPage.bookAppointment({ ...testData.appointment, visitDate: '' });
    await expect(page).toHaveURL(/#appointment/);
    await expect(confirmationPage.heading).not.toBeVisible();
  });
});
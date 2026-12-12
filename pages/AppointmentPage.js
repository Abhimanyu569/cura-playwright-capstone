export class AppointmentPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Make Appointment' });
    this.facilitySelect = page.locator('#combo_facility');
    this.readmissionCheckbox = page.getByLabel('Apply for hospital readmission');
    this.visitDateInput = page.locator('#txt_visit_date');
    this.commentInput = page.getByPlaceholder('Comment');
    this.bookButton = page.getByRole('button', { name: 'Book Appointment' });
  }

  programRadio(program) {
    return this.page.getByRole('radio', { name: program, exact: true });
  }

  async bookAppointment({ facility, readmission, program, visitDate, comment }) {
    await this.facilitySelect.selectOption(facility);
    if (readmission) {
      await this.readmissionCheckbox.check();
    }
    await this.programRadio(program).check();
    await this.visitDateInput.click();
    await this.visitDateInput.pressSequentially(visitDate);
    await this.visitDateInput.press('Tab');
    await this.commentInput.fill(comment);
    await this.bookButton.click();
  }
}
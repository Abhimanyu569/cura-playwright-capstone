export class ConfirmationPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Appointment Confirmation' });
    this.facility = page.locator('#facility');
    this.readmission = page.locator('#hospital_readmission');
    this.program = page.locator('#program');
    this.visitDate = page.locator('#visit_date');
    this.comment = page.locator('#comment');
    this.goHomeButton = page.getByRole('link', { name: 'Go to Homepage' });
  }
}
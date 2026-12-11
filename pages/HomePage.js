export class HomePage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'CURA Healthcare Service', level: 1 });
    this.makeAppointmentButton = page.getByRole('link', { name: 'Make Appointment' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async clickMakeAppointment() {
    await this.makeAppointmentButton.click();
  }
}
export class HistoryPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'History' });
    this.visitDate = page.locator('.panel-heading');
    this.facility = page.locator('#facility');
    this.program = page.locator('#program');
    this.comment = page.locator('#comment');
  }
}
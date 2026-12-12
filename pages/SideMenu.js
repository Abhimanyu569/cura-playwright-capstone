export class SideMenu {
  constructor(page) {
    this.page = page;
    this.menuToggle = page.locator('#menu-toggle');
    this.historyLink = page.getByRole('link', { name: 'History' });
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
  }

  async open() {
    await this.menuToggle.click();
  }

  async goToHistory() {
    await this.open();
    await this.historyLink.click();
  }

  async logout() {
    await this.open();
    await this.logoutLink.click();
  }
}
export class LoginPage {

  constructor(page) {
    this.page = page;

    // Locators: WHERE things are on the login page
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.loginButton   = page.getByRole('button', { name: 'Login' });
    this.errorMessage  = page.locator('.text-danger');
  }

  // Action: open the login page
  async goto() {
    await this.page.goto('/profile.php#login');
  }

  // Action: log in with any username and password
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
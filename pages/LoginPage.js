
import { logger } from '../utils/logger.js';

export class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', {
      name: 'Login',
    });
    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
  }

  async navigateToLoginPage() {
    await this.page.goto('/web/index.php/auth/login');
    logger.info('Opened the login page');
  }

  async openDashboard() {
    await this.page.goto('/web/index.php/dashboard/index');
    logger.info('Opened the authenticated dashboard');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    logger.info('Submitted the admin login form');
  }
}

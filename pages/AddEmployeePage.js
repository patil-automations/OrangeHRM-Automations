import { logger } from '../utils/logger.js';

export class AddEmployeePage {
  constructor(page) {
    this.page = page;
    this.pimNavigation = page.getByRole('link', { name: 'PIM', exact: true });
    this.addEmployeeLink = page.getByRole('link', { name: 'Add Employee', exact: true });
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.middleNameInput = page.getByPlaceholder('Middle Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
  }

  employeeIdInput() {
    return this.page
      .locator('.oxd-input-group')
      .filter({ has: this.page.locator('.oxd-label', { hasText: 'Employee Id' }) })
      .locator('input');
  }

  async openAddEmployee() {
    await this.pimNavigation.click();
    await this.addEmployeeLink.click();
    logger.info('Opened the Add Employee form');
  }

  async createEmployee({ firstName, middleName = '', lastName }) {
    await this.firstNameInput.fill(firstName);
    if (middleName) {
      await this.middleNameInput.fill(middleName);
    }
    await this.lastNameInput.fill(lastName);

    const employeeIdInput = this.employeeIdInput();
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const employeeId = (await employeeIdInput.inputValue()).trim();
      const createResponse = this.page.waitForResponse((response) => {
        const url = new URL(response.url());
        return url.pathname.endsWith('/api/v2/pim/employees')
          && response.request().method() === 'POST';
      });

      await this.saveButton.click();
      const response = await createResponse;
      if (response.ok()) {
        await this.page.waitForURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/);
        logger.info(`Created employee with ID ${employeeId}`);
        return employeeId;
      }

      const responseBody = await response.text();
      if (!/employee\s*id.*already exists/i.test(responseBody)) {
        throw new Error(`Employee creation failed with status ${response.status()}`);
      }

      if (!/^\d+$/.test(employeeId)) {
        throw new Error('Cannot retry duplicate Employee ID because it is not numeric');
      }

      logger.info(`Employee ID ${employeeId} already exists; retrying with the next ID`);
      await employeeIdInput.fill(String(Number(employeeId) + 1));
    }

    throw new Error('Employee creation failed after three Employee ID attempts');
  }
}

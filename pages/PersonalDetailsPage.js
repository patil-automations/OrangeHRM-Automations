import { logger } from '../utils/logger.js';

export class PersonalDetailsPage {
  constructor(page) {
    this.page = page;
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.updatedMessage = page.getByText('Successfully Updated', { exact: true });
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true }).first();
  }

  async openEmployeeRecord(employeeId) {
    const row = this.page.getByRole('row').filter({ hasText: employeeId });
    await row.locator('.oxd-table-cell').nth(2).click();
    logger.info(`Opened personal details for employee ID ${employeeId}`);
  }

  async updateLastName(lastName) {
    await this.lastNameInput.fill(lastName);

    const updateCompleted = this.page.waitForResponse((response) => {
      const url = new URL(response.url());
      return url.pathname.includes('/api/v2/pim/employees')
        && response.request().method() !== 'GET';
    });

    await this.saveButton.click();
    const response = await updateCompleted;
    logger.info('Updated employee last name');
    return response.json();
  }
}

import { logger } from '../utils/logger.js';

export class EmployeeListPage {
  constructor(page) {
    this.page = page;
    this.employeeIdInput = page
      .locator('.oxd-input-group')
      .filter({ has: page.locator('.oxd-label', { hasText: 'Employee Id' }) })
      .locator('input');
    this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
    this.employeeListLink = page.getByRole('link', { name: 'Employee List', exact: true });
    this.noRecordsMessage = page.locator('span.oxd-text--span').filter({ hasText: /^No Records Found$/ });
  }

  async openEmployeeList() {
    const listLoaded = this.page.waitForResponse((response) => {
      const url = new URL(response.url());
      return url.pathname.endsWith('/api/v2/pim/employees')
        && !url.searchParams.has('employeeId')
        && response.ok();
    });

    await this.employeeListLink.click();
    await listLoaded;
    logger.info('Opened the Employee List');
  }

  async searchByEmployeeId(employeeId) {
    await this.employeeIdInput.fill(employeeId);

    const searchCompleted = this.page.waitForResponse((response) => {
      const url = new URL(response.url());
      return url.pathname.endsWith('/api/v2/pim/employees')
        && url.searchParams.get('employeeId') === employeeId
        && response.ok();
    });

    await this.searchButton.click();
    await searchCompleted;
    logger.info(`Searched for employee ID ${employeeId}`);
  }

  employeeRow(employeeId) {
    return this.page.getByRole('row').filter({ hasText: employeeId });
  }

  async deleteEmployee(employeeId) {
    const row = this.employeeRow(employeeId);
    await row.getByRole('cell').last().getByRole('button').nth(1).click();
    await this.page.getByRole('dialog')
      .getByRole('button', { name: /yes, delete/i })
      .click();
    logger.info(`Deleted employee ID ${employeeId}`);
  }
}

import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AddEmployeePage } from '../pages/AddEmployeePage.js';
import { EmployeeListPage } from '../pages/EmployeeListPage.js';
import { PersonalDetailsPage } from '../pages/PersonalDetailsPage.js';

export const AUTH_STATE_PATH = 'playwright/.auth/admin.json';

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  addEmployeePage: async ({ page }, use) => {
    await use(new AddEmployeePage(page));
  },

  employeeListPage: async ({ page }, use) => {
    await use(new EmployeeListPage(page));
  },

  personalDetailsPage: async ({ page }, use) => {
    await use(new PersonalDetailsPage(page));
  },

  adminUser: async ({}, use) => {
    const username = process.env.ADMIN_USERNAME;
    const password = process.env.ADMIN_PASSWORD;

    if (!username || !password) {
      throw new Error('Admin credentials are missing in .env');
    }

    await use({ username, password });
  },
});

export { expect };

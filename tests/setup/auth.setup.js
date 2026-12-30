import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { AUTH_STATE_PATH, test as setup, expect } from '../../fixtures/pageFixtures.js';

setup('Log in as admin', async ({ page, loginPage, adminUser }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.login(adminUser.username, adminUser.password);
  await expect(loginPage.dashboardHeading).toBeVisible();

  await mkdir(dirname(AUTH_STATE_PATH), { recursive: true });
  await page.context().storageState({ path: AUTH_STATE_PATH });
});

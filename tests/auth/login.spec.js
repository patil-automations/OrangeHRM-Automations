import { test, expect } from '../../fixtures/pageFixtures.js';

test.use({ storageState: { cookies: [], origins: [] } });

test('Admin should login successfully', async ({ loginPage, adminUser }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.login(adminUser.username, adminUser.password);
  await expect(loginPage.dashboardHeading).toBeVisible();
});

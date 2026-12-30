import { test, expect } from '../../fixtures/pageFixtures.js';
import { createEmployeeData } from '../../test-data/employee.js';

test('Admin can create, find, update, and delete an employee', async ({
  loginPage,
  addEmployeePage,
  employeeListPage,
  personalDetailsPage,
}) => {
  const employee = createEmployeeData();
  let employeeId;

  await test.step('Open the dashboard and create an employee', async () => {
    await loginPage.openDashboard();
    await expect(loginPage.dashboardHeading).toBeVisible();

    await addEmployeePage.openAddEmployee();
    employeeId = await addEmployeePage.createEmployee(employee);

    expect(employeeId, 'OrangeHRM should generate an employee ID').not.toBe('');
  });

  await test.step('Find the employee using the captured ID', async () => {
    await employeeListPage.openEmployeeList();
    await employeeListPage.searchByEmployeeId(employeeId);

    const row = employeeListPage.employeeRow(employeeId);
    await expect(row).toBeVisible();
    await expect(row).toContainText(employee.firstName);
    await expect(row).toContainText(employee.lastName);
  });

  await test.step('Update and verify the employee details', async () => {
    await personalDetailsPage.openEmployeeRecord(employeeId);
    await expect(personalDetailsPage.lastNameInput).toHaveValue(employee.lastName);
    const updateResult = await personalDetailsPage.updateLastName(employee.updatedLastName);
    expect(updateResult.data.lastName).toBe(employee.updatedLastName);
    await expect(personalDetailsPage.updatedMessage).toBeVisible();

    // Reload the record through the list so the check confirms the saved value.
    await employeeListPage.openEmployeeList();
    await employeeListPage.searchByEmployeeId(employeeId);
    await personalDetailsPage.openEmployeeRecord(employeeId);
    await expect(personalDetailsPage.lastNameInput).toHaveValue(employee.updatedLastName);
  });

  await test.step('Delete the employee and verify it is absent', async () => {
    await employeeListPage.openEmployeeList();
    await employeeListPage.searchByEmployeeId(employeeId);
    await expect(employeeListPage.employeeRow(employeeId)).toBeVisible();

    await employeeListPage.deleteEmployee(employeeId);
    await employeeListPage.searchByEmployeeId(employeeId);
    await expect(employeeListPage.noRecordsMessage).toBeVisible();
  });
});

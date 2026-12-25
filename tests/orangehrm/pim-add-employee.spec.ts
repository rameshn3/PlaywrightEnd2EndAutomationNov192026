import { test, expect } from '../../fixtures/orangeHrmFixtures';

test.describe('PIM employee records', () => {
  test('Add an employee with valid required details', async ({
    authenticatedOrangeHrmPimPage,
  }) => {
    const pimPage = authenticatedOrangeHrmPimPage;
    const firstName = `Qa${Date.now()}`;
    const lastName = 'PimEmployee';
    let employeeId = '';

    try {
      await pimPage.openAddEmployee();
      await expect(pimPage.firstNameInput).toBeVisible();
      await expect(pimPage.lastNameInput).toBeVisible();
      await expect(pimPage.employeeIdInput).toBeVisible();

      await pimPage.firstNameInput.fill(firstName);
      await pimPage.lastNameInput.fill(lastName);
      employeeId = (await pimPage.employeeIdInput.inputValue()).trim();
      expect(employeeId).not.toBe('');

      await pimPage.saveButton.click();
      await expect(pimPage.saveSuccessToast).toBeVisible();
      await expect.poll(() => pimPage.isOnPersonalDetailsPage()).toBe(true);

      await expect(pimPage.firstNameInput).toHaveValue(firstName);
      await expect(pimPage.lastNameInput).toHaveValue(lastName);
      await expect(pimPage.employeeIdInput).toHaveValue(employeeId);
    } finally {
      if (employeeId) {
        await pimPage.deleteEmployeeById(employeeId);
      }
    }
  });
});

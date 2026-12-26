import { test, expect } from '../../fixtures/orangeHrmFixtures';

test.describe('PIM employee records', () => {
  test('Search employees by ID, show no match, and reset the filters', async ({
    authenticatedOrangeHrmPimPage,
  }) => {
    const pimPage = authenticatedOrangeHrmPimPage;
    await pimPage.openEmployeeList();

    const firstEmployeeRow = pimPage.employeeRows.first();
    await expect(firstEmployeeRow).toBeVisible();
    const employeeId = (
      await firstEmployeeRow.getByRole('cell').nth(1).innerText()
    ).trim();
    expect(employeeId).not.toBe('');

    await pimPage.searchByEmployeeId(employeeId);
    await expect(pimPage.employeeRow(employeeId)).toHaveCount(1);

    await pimPage.searchByEmployeeId('9999999999');
    await expect(pimPage.noRecordsFound).toBeVisible();

    await pimPage.resetButton.click();
    await expect(pimPage.employeeRow(employeeId)).toBeVisible();
  });
});

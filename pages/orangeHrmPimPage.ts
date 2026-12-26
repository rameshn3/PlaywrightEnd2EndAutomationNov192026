import { Locator, Page } from '@playwright/test';
import { BasePage } from './basePage';

export class OrangeHrmPimPage extends BasePage {
  readonly pimLink: Locator;
  readonly employeeListLink: Locator;
  readonly addEmployeeLink: Locator;
  readonly employeeIdSearchInput: Locator;
  readonly noRecordsFound: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly employeeRows: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly saveButton: Locator;
  readonly saveSuccessToast: Locator;

  constructor(page: Page) {
    super(page);
    this.pimLink = page.getByRole('link', { name: 'PIM', exact: true });
    this.employeeListLink = page.getByRole('link', { name: 'Employee List', exact: true });
    this.addEmployeeLink = page.getByRole('link', { name: 'Add Employee', exact: true });
    this.employeeIdSearchInput = this.inputForLabel('Employee Id');
    this.noRecordsFound = page
      .locator('span.oxd-text--span')
      .filter({ hasText: 'No Records Found' });
    this.searchButton = page.getByRole('button', { name: 'Search', exact: true });
    this.resetButton = page.getByRole('button', { name: 'Reset', exact: true });
    this.employeeRows = page.locator('.oxd-table-body .oxd-table-row');
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
    this.employeeIdInput = this.inputForLabel('Employee Id');
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
    this.saveSuccessToast = page
      .locator('.oxd-toast-content-text')
      .filter({ hasText: 'Successfully Saved' });
  }

  async openEmployeeList(): Promise<void> {
    await this.pimLink.click();
    await this.employeeListLink.click();
  }

  async openAddEmployee(): Promise<void> {
    await this.pimLink.click();
    await this.addEmployeeLink.click();
  }

  async searchByEmployeeId(employeeId: string): Promise<void> {
    await this.employeeIdSearchInput.fill(employeeId);
    await this.searchButton.click();
  }

  employeeRow(employeeId: string): Locator {
    return this.employeeRows.filter({ hasText: employeeId });
  }

  getText(text: string): Locator {
    return this.page.getByText(text, { exact: true });
  }

  isOnPersonalDetailsPage(): boolean {
    return /\/pim\/viewPersonalDetails\/empNumber\/\d+$/.test(this.page.url());
  }

  private inputForLabel(label: string): Locator {
    return this.page
      .locator('.oxd-input-group')
      .filter({ has: this.page.getByText(label, { exact: true }) })
      .getByRole('textbox');
  }

  async deleteEmployeeById(employeeId: string): Promise<void> {
    await this.openEmployeeList();
    await this.searchByEmployeeId(employeeId);

    const employeeRow = this.employeeRow(employeeId);
    if ((await employeeRow.count()) === 0) {
      return;
    }

    await employeeRow.getByRole('checkbox').check();
    await this.page.getByRole('button', { name: 'Delete Selected' }).click();
    await this.page.getByRole('button', { name: 'Yes, Delete', exact: true }).click();
    await employeeRow.waitFor({ state: 'detached' });
  }
}

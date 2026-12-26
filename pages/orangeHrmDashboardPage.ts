import { Locator, Page } from '@playwright/test';
import { BasePage } from './basePage';

export class OrangeHrmDashboardPage extends BasePage {
  readonly dashboardLink: Locator;
  readonly currentUserProfile: Locator;
  readonly sidePanel: Locator;
  readonly searchInput: Locator;
  readonly navigationLinks: Locator;
  readonly timeAtWorkWidget: Locator;
  readonly punchedIn: Locator;
  readonly punchedOut: Locator;
  readonly timeWidgetPunchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.dashboardLink = page.getByRole('link', { name: 'Dashboard' });
    this.currentUserProfile = page.locator('.oxd-userdropdown-name');
    this.sidePanel = page.getByRole('navigation', { name: 'Sidepanel' });
    this.searchInput = page.getByRole('textbox', { name: 'Search' });
    this.navigationLinks = this.sidePanel.getByRole('list').getByRole('link');
    this.timeAtWorkWidget = page
      .locator('.orangehrm-dashboard-widget')
      .filter({ hasText: 'Time at Work' });
    this.punchedIn = page.getByText('Punched In', { exact: true });
    this.punchedOut = page.getByText('Punched Out', { exact: true });
    this.timeWidgetPunchButton = this.timeAtWorkWidget.getByRole('button');
  }

  async goToDashboard(): Promise<void> {
    await this.dashboardLink.click();
  }

  async openQuickLaunchAction(action: string): Promise<void> {
    await this.page.getByRole('button', { name: action, exact: true }).click();
  }

  getHeading(name: string): Locator {
    return this.page.getByRole('heading', { name });
  }

  getText(text: string): Locator {
    return this.page.getByText(text, { exact: true });
  }

  getQuickLaunchButton(action: string): Locator {
    return this.page.getByRole('button', { name: action, exact: true });
  }

  async clickTimeWidgetPunchButton(): Promise<void> {
    await this.timeWidgetPunchButton.click();
  }

  async confirmPunch(action: 'In' | 'Out'): Promise<void> {
    await this.page.getByRole('button', { name: action, exact: true }).click();
  }
}

import { Locator, Page } from '@playwright/test';
import { BasePage } from './basePage';

export class OrangeHrmLoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly resetPasswordButton: Locator;

  constructor(
    page: Page,
    private readonly baseUrl: string,
    private readonly username: string,
    private readonly password: string,
  ) {
    super(page);
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.forgotPasswordLink = page.getByText('Forgot your password?', { exact: true });
    this.resetPasswordButton = page.getByRole('button', { name: 'Reset Password' });
  }

  async goto(): Promise<void> {
    await this.page.goto(new URL('/web/index.php/auth/login', this.baseUrl).toString());
  }

  getHeading(name: string): Locator {
    return this.page.getByRole('heading', { name });
  }

  getText(text: string): Locator {
    return this.page.getByText(text, { exact: true });
  }

  async login(): Promise<void> {
    await this.goto();
    await this.submitCredentials();
  }

  async submitCredentials(): Promise<void> {
    await this.usernameInput.fill(this.username);
    await this.passwordInput.fill(this.password);
    await this.loginButton.click();
  }

  async openPasswordReset(): Promise<void> {
    await this.goto();
    await this.forgotPasswordLink.click();
  }

  async submitPasswordResetWithoutUsername(): Promise<void> {
    await this.resetPasswordButton.click();
  }
}

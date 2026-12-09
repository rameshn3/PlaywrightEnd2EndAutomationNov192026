import {Locator,Page} from "@playwright/test";
import {BasePage} from "./basePage";
import {getCredentials} from "../utils/auth";

export class LoginPage extends BasePage {
    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;
    private errorMessage: Locator;
    private swaglabsLogo: Locator;

    constructor(page: Page) {
        super(page);
       // this.usernameInput = page.locator('#user-name');
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.locator('#password');
       // this.loginButton = page.locator('#login-button');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.locator('[data-test="error"]');
       // this.swaglabsLogo = page.locator('.login_logo');
        this.swaglabsLogo = page.getByText('Swag Labs');
    }

    async login(userType: string): Promise<void> {
        const credentials = getCredentials(userType);
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        await this.loginButton.click();
    }

    async getErrorMessage(): Promise<string> {
        return await this.errorMessage.textContent() || '';
    }

    async isSwagLabsLogoVisible(): Promise<boolean> {
        return await this.swaglabsLogo.isVisible();
    }
}

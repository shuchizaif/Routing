import { expect, type Locator, type Page } from '@playwright/test';

export class BasePage {
    protected readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly signInButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByLabel('Username or Email');
        this.passwordInput = page.locator('#password');
        this.signInButton = page.getByRole('button', { name: 'Sign In' });
    }

    async goto(url = process.env.rmsLoginUrl): Promise<void> {
        if (!url) {
            throw new Error('rmsLoginUrl is not set in the environment');
        }

        await this.page.goto(url);
    }

    async gotoUrl(url = process.env.rmsLoginUrl): Promise<void> {
        if (!url) {
            throw new Error('rmsLoginUrl is not set in the environment');
        }
        await this.page.goto(url);
    }

    async login(
        username = process.env.TEST_EMAIL,
        password = process.env.TEST_PASSWORD,
    ): Promise<void> {
        if (!username) {
            throw new Error('TEST_EMAIL is not set in the environment');
        }
        if (!password) {
            throw new Error('TEST_PASSWORD is not set in the environment');
        }

        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.signInButton.click();
        await this.page.waitForLoadState('domcontentloaded');
        console.log('Login Successful');
    }

    async selectWarehouse(warehouseName = 'Deliverit Gurugram'): Promise<void> {
        const warehouseDropdown = this.page.getByRole('combobox');
        const warehouseOption = this.page.getByRole('option', {
            name: warehouseName,
            exact: true,
        });

        await warehouseDropdown.click();
        console.log('Warehouse dropdown opened');
        await expect(warehouseOption).toBeVisible();
        await warehouseOption.click();
        console.log(`${warehouseName} warehouse selected`);
    }

    async expectLoginFormVisible(): Promise<void> {
        await expect(this.usernameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.signInButton).toBeVisible();
    }

    async loginWithValidCredentials(): Promise<void> {
        await this.gotoUrl();
        await this.expectLoginFormVisible();
        await this.login();
    }
}

import { Page, Locator, expect } from '@playwright/test';

export class HomePage {

    private readonly page: Page;

    private readonly userButton: Locator;
    private readonly myAccountTab: Locator;

    constructor(page: Page) {
        this.page = page;

        this.userButton = page.getByRole('button', { name: 'User' });
        this.myAccountTab = page.getByText('MyAccount', { exact: true });
    }

    async clickUserButton() {
        await this.userButton.click();
    }

    async clickMyAccountTab() {
        await this.myAccountTab.click();
    }

    async verifyMyAccountPageLaunched() {
        await expect(this.page).toHaveURL(/myaccount/i);
    }
}
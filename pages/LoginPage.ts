import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton:  Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByLabel('Username or Email');
    this.passwordInput = page.locator('#password');
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
  }

  async goto() {
    await this.page.goto('https://ambitious-mushroom-0d5772d00.7.azurestaticapps.net/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill("deepak.vats@Route.com");
    await this.passwordInput.fill("Deliverit@2026");
    await this.signInButton.click();
  }

  async expectLoginFormVisible() {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.signInButton).toBeVisible();
  }
}

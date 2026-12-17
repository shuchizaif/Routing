import { expect, Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CustomerLoginPage extends BasePage {
    private readonly loginButton: Locator;
    private readonly mobileNumberInput: Locator;
    private readonly mobileContinueButton: Locator;
    private readonly otpInputs: Locator;
    private readonly otpContinueButton: Locator;
    private readonly outletHeading: Locator;
    private readonly outletSelection: Locator;
    private readonly outletCards: Locator;

    constructor(page: Page) {
        super(page);

        this.loginButton = page.getByText('Login', { exact: true });
        this.mobileNumberInput = page.getByPlaceholder('Enter mobile number');
        this.mobileContinueButton = page.getByRole('button', { name: 'Continue', exact: true });
        this.otpInputs = page.getByRole('textbox', {
            name: /^Please enter OTP character [1-6]$/,
        });
        this.otpContinueButton = page.getByRole('button', {
            name: 'Continue',
            exact: true,
        });
        this.outletHeading = page.getByRole('heading', {
            name: 'Select Outlet Location',
            exact: true,
        });
        this.outletSelection = page.locator("//div[@class='outletList_outlet-name__24OFx' and text()='Gurugram Wala Outlet']"
      );
        this.outletCards = page.locator('div[class*="cursor-pointer"]').filter({
            has: page.locator('p'),
        });
    }

    async gotoCustomerUrl(): Promise<void> {
        await this.page.goto('https://customer-qa.deliverit.net.in/');
    }

    async clickLoginButton(): Promise<void> {
        await this.loginButton.click();
    }

    async enterMobileNumber(mobileNumber: string): Promise<void> {
        await this.mobileNumberInput.fill(mobileNumber);
    }

    async clickContinueButton(): Promise<void> {
        await this.mobileContinueButton.first().click();
    }

    async enterOTP(otp: string): Promise<void> {
        expect(otp).toMatch(/^\d{6}$/);
        await expect(this.otpInputs).toHaveCount(6);

        for (let index = 0; index < otp.length; index++) {
            await this.otpInputs.nth(index).fill(otp[index]);
        }
    }

    async selectOutlet(): Promise<void> {
        await expect(this.outletHeading).toBeVisible({ timeout: 10000 });
        await expect(this.outletSelection).toBeVisible({ timeout: 10000 });
       await this.outletSelection.first().click();
    }

    async initiateCustomerLogin(mobileNumber: string, otp: string): Promise<void> {
        await this.gotoCustomerUrl();
        await this.clickLoginButton();
        await this.enterMobileNumber(mobileNumber);
        await this.clickContinueButton();
        await this.enterOTP(otp);
        await expect(this.otpContinueButton.last()).toBeVisible();
        await this.otpContinueButton.last().click({ force: true });
        await this.selectOutlet();
        console.log('Customer login successful');
    }
}
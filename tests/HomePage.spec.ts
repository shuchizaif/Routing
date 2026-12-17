import { test } from '@playwright/test';
import { CustomerLoginPage } from '../pages/CustomerLogin';
import { HomePage } from '../pages/HomePage';

test('User should navigate to MyAccount page', async ({ page }) => {

    const customerLogin = new CustomerLoginPage(page);
    const homePage = new HomePage(page);

    // Step 1: Login
    await customerLogin.gotoUrl();
    await customerLogin.loginWithValidCredentials();

    // Step 2: Verify Home Page
    await page.waitForLoadState('domcontentloaded');
    console.log('Home Page loaded successfully');

    // Step 3: Click User button
    await homePage.clickUserButton();

    // Step 4: Select MyAccount
    await homePage.clickMyAccountTab();

    // Step 5: Verify MyAccount page
    await homePage.verifyMyAccountPageLaunched();

});
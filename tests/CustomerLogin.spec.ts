import { test } from '@playwright/test';
import { CustomerLoginPage } from '../pages/CustomerLogin';

test('Customer should login successfully using mobile number and OTP', async ({ page }) => {

    const customerLogin = new CustomerLoginPage(page);

    await customerLogin.initiateCustomerLogin(
        '6768696000',


        '123456'
    );

});

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.expectLoginFormVisible();
  await loginPage.login('your-username', 'your-password');

  await expect(page).toHaveURL(/ambitious-mushroom-0d5772d00\.7\.azurestaticapps\.net/);
});
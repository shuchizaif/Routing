import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CreateRouteNoClusterPage } from '../pages/CreateRouteNoCluster';

test.describe('Create Route (CU)', () => {
  test('opens the Create Route page successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const createRoutePage = new CreateRouteNoClusterPage(page);

    await loginPage.goto();
    await loginPage.expectLoginFormVisible();
    await loginPage.login('deepak.vats@Route.com', 'Deliverit@2026');
    console.log('Login successful.');

    await createRoutePage.openCreateRouteCuTab();
    await createRoutePage.waitForPage();
    console.log('Create Route (CU) page opened successfully.');
    await createRoutePage.unselectAllOrders();
    console.log(' All orders unselected.');
    await createRoutePage.CreateRoute();
    await expect(createRoutePage.CreateRouteButton).toBeDisabled();
    console.log('Create Route button is disabled on unselecting all orders, as expected.');
    const firstOrderId = await createRoutePage.copyFirstOrderId();
    console.log('Copied first order ID:', firstOrderId);
    await createRoutePage.copyFirstOrderIdAndSearch();
    console.log('Orderid searched successfully in the Search by Order ID field.');
    
  });
});

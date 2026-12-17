import { test } from '@playwright/test';
import { CreateRouteNoClusterPage } from '../pages/CreateRouteNoCluster';

test.describe('Create Route (CU)', () => {
  test('opens the Create Route page successfully', async ({ page }) => {
    const createRoutePage = new CreateRouteNoClusterPage(page);
    await createRoutePage.loginWithValidCredentials();
    await createRoutePage.selectWarehouse();
    await createRoutePage.openCreateRouteCuTab();
    await createRoutePage.waitForPage();
    await createRoutePage.unselectAllOrders();
    await createRoutePage.copyFirstOrderIdAndSearch();
    await createRoutePage.selectFewStandardOrdersAllVehicles();
    await createRoutePage.clickCreateRouteButton();
    await createRoutePage.selectQuickDeliverytype();
    await createRoutePage.selectAllQuickAllVehicles();
  
  });
});
import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';

test('User should land on Dashboard after login', async ({ page }) => {

  const dashboardPage = new DashboardPage(page);

  // Step 1: Open URL and login
 // await dashboardPage.gotoUrl();
  //await dashboardPage.loginWithValidCredentials();
   

  // Step 2: Navigate to Dashboard
  await dashboardPage.gotoDashboard();
  //await dashboardPage.selectWarehouse();
  await dashboardPage.selectDate(20, 'November');

  await expect(page.getByText('Standard Routes Overview', { exact: true })).toBeVisible();
  await expect(page.getByText('Quick Routes Overview', { exact: true })).toBeVisible();

  // Step 3: Fetch all UI dashboard metrics
  const allDashboardMetrics =
    await dashboardPage.readAllDashboardRoutes();

  const { standardRoutes, quickRoutes } =
    allDashboardMetrics.delayedRoutes;

  console.log('STANDARD DELAYED ROUTES:', standardRoutes);
  console.log('QUICK DELAYED ROUTES:', quickRoutes);

  console.log(
    'All dashboard metrics:',
    JSON.stringify(allDashboardMetrics, null, 2)
  );

  // Step 4: Fetch Standard Routes count from DB
 /* const standardjobs =
    await dashboardPage.getTotalStandardRoutesFromDB();

  const stdbCount = Number(standardjobs?.count ?? '0');

  console.log(
    'DB Count of Total Routes for Standard Type =',
    stdbCount
  );

  // Step 5: Fetch Quick Routes count from DB
  const quickjobs =
    await dashboardPage.getTotalQuickRoutesFromDB();

  const qdbCount = Number(quickjobs?.count ?? '0');

  console.log(
    'DB Count of Total Routes for Quick Type =',
    qdbCount
  );

  // Step 6: Send UI metrics to n8n webhook
  const webhookUrl = process.env.N8N_COMPARE_URL;

  if (!webhookUrl) {
    throw new Error(
      'N8N_COMPARE_URL environment variable is not set'
    );
  }

  const response = await page.request.post(webhookUrl, {

    headers: {
      'X-API-Key': process.env.N8N_API_KEY ?? ''
    },

    data: {
      warehouse: 'noida',
      warehouseId: '1',
      routeDate: '2026-10-22',

      ui: {
        standard: allDashboardMetrics.standardRoutes,
        quick: allDashboardMetrics.quickRoutes,
      },

      orders: {
        standard: allDashboardMetrics.standardOrders,
        quick: allDashboardMetrics.quickOrders,
      },

      db: {
        standard: stdbCount,
        quick: qdbCount,
      }
    },
  });

  console.log('n8n response status:', response.status());
  console.log('n8n response body:', await response.text());

  expect(response.ok()).toBeTruthy();*/

});

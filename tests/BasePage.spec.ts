
import { test as base, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { CreateRouteNoClusterPage } from '../pages/CreateRouteNoCluster';
import { PlanRoutePage } from '../pages/PlanRoute';

type TestFixtures =
    {
        dashboardPage: DashboardPage;
        createRoutePage: CreateRouteNoClusterPage;
        planRoutePage: PlanRoutePage;
    };

export const test = base.extend<TestFixtures>
    ({

        dashboardPage: async ({ page }, use) => {
            await use(new DashboardPage(page));
        },

        createRoutePage: async ({ page }, use) => {
            await use(new CreateRouteNoClusterPage(page));
        },

        planRoutePage: async ({ page }, use) => {
            await use(new PlanRoutePage(page));
        },

    });

export { expect };

test('Call BasePage reusable methods and child page methods', async ({
    dashboardPage,
    createRoutePage,
    planRoutePage,
}) => {

    test.setTimeout(60_000);

    // Login and select warehouse
    await planRoutePage.loginWithValidCredentials();
    await planRoutePage.selectWarehouse();

    // Dashboard operations
    await dashboardPage.gotoDashboard();
    await dashboardPage.selectDate(20, 'November');
    await dashboardPage.readAllDashboardRoutes();

    // Create Route operations
    await createRoutePage.openCreateRouteCuTab();
    await createRoutePage.waitForPage();
    await createRoutePage.unselectAllOrders();
    await createRoutePage.copyFirstOrderIdAndSearch();
    await createRoutePage.selectFewStandardOrdersAllVehicles();
    await createRoutePage.clickCreateRouteButton();
    await createRoutePage.selectQuickDeliverytype();
    await createRoutePage.selectAllQuickAllVehicles();
    await createRoutePage.reload();

    // Plan Route operations
    await planRoutePage.openPlanRoutePage();
    await planRoutePage.verifyPlanRoutePageTitle();
    await planRoutePage.verifyPlanRouteJobs();
    await planRoutePage.excelDownload();
    await planRoutePage.clickAccordianJob();
    await planRoutePage.getFirstOrderId();
    await planRoutePage.fetchAndSearchFirstOrderId();
    await planRoutePage.pauseForDebug(3000);
    await planRoutePage.selectVehicleNameFilter(); // Pause for 5 seconds to observe the console output
    await planRoutePage.fetchAndSearchVehicleName();
    await planRoutePage.verifyRouteWeight();
    console.log('BasePage reusable methods and page methods executed successfully');

});
import { test } from '@playwright/test';
import { PlanRoutePage } from '../pages/PlanRoute';

test.describe('Plan Route', () => {

    test('logs in and opens Plan Routes to search for the newly created job', async ({ page }) => {

        const planRoutePage = new PlanRoutePage(page);

        await planRoutePage.loginWithValidCredentials();
        await planRoutePage.selectWarehouse();
        await planRoutePage.openPlanRoutePage();
        await planRoutePage.verifyPlanRoutePageTitle();
        await planRoutePage.verifyPlanRouteJobs();
        //await planRoutePage.excelDownload();


    });

});

import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test('User should land on Dashboard after login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.goto();
  await loginPage.expectLoginFormVisible();
  await loginPage.login('deepak.vats@Route.com', 'Deliverit@2026');

 

  await dashboardPage.gotoDashboard();
  console.log('User has navigated to the Dashboard page clicking on the Dashboard link in the navigation bar.');
   
   await dashboardPage.waitForDashboard();
  console.log('User has successfully landed on the Dashboard page.');
  console.log('Warehouse has been selected as "DeliverIT Gurgaon" from the dropdown now.');
  await dashboardPage.selectDate(30,"September");
  await page.waitForTimeout(5000);

  const totalRoutesText = await dashboardPage.getStandardTotalRoutesValue();
  const totalRoutes = Number(totalRoutesText?.trim() ?? '0');
  console.log(`Total Routes in Standard Order: ${totalRoutes}`);

  const jobs = await dashboardPage.getJobsFromDB();
  const dbCount = Number(jobs?.count ?? '0');

  console.log('UI Total Routes =', totalRoutes);
  console.log('DB Count =', dbCount);

  if (totalRoutes === dbCount) {
    console.log('Both values match');
  } else {
    console.log('Values do not match');
  }

  const uiOnTimeRoutesText = await dashboardPage.getOnTimeRoutesValue();
  const uiOnTimeRoutes = Number(uiOnTimeRoutesText?.trim() ?? '0');

  const dbOnTimeRoutesValue = await dashboardPage.getOnTimeRoutesCount();
  const dbOnTimeRoutes = Number(dbOnTimeRoutesValue?.count ?? '0');

  console.log('UI On-time Routes =', uiOnTimeRoutes);
  console.log('DB On-time Routes =', dbOnTimeRoutes);

  if (uiOnTimeRoutes === dbOnTimeRoutes) {
    console.log('On-time routes match');
  } else {
    console.log('On-time routes do not match');
  }

  const uiDelayedRoutesText = await dashboardPage.getDelayedRoutesValue();
  const uiDelayedRoutes = Number(uiDelayedRoutesText?.trim() ?? '0');

  const dbDelayedRoutesValue = await dashboardPage.getDelayedRoutesCount();
  const dbDelayedRoutes = Number(dbDelayedRoutesValue?.count ?? '0');

  console.log('UI Delayed Routes =', uiDelayedRoutes);
  console.log('DB Delayed Routes =', dbDelayedRoutes);

  if (uiDelayedRoutes === dbDelayedRoutes) {
    console.log('Delayed routes match');
  } else {
    console.log('Delayed routes do not match');
  }

   /*const uiDispatchedRoutesText = await dashboardPage.getStandardDispatchedRoutesValue();
  const uiDispatchedRoutes = Number(uiDispatchedRoutesText?.trim() ?? '0');

  const dbDispatchedRoutesValue = await dashboardPage.getDispatchedRoutesCount();
  const dbDispatchedRoutes = Number(dbDispatchedRoutesValue?.count ?? '0');

  console.log('UI Dispatched Routes =', uiDispatchedRoutes);
  console.log('DB Dispatched Routes =', dbDispatchedRoutes);

  if (uiDispatchedRoutes === dbDispatchedRoutes) {
    console.log('Dispatched routes match');
  } else {
    console.log('Dispatched routes do not match');
  }*/









});
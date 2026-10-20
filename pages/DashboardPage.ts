import { expect, type Locator, type Page } from '@playwright/test';
import { DBUtils } from '../utils/DBUtils';

export class DashboardPage {
  readonly page: Page;
  readonly warehouseLabel: Locator;
  readonly warehouseDropdown: Locator;
  readonly dashboardNavLink: Locator;
  readonly datePickerButton: Locator;
  readonly standardRoutesOverview: Locator;
  readonly standardTotalRoutesValue: Locator;
  readonly standardOnTimeRoutesValue: Locator;
  readonly standardDelayedRoutesValue: Locator;
  readonly standardDispatchedRoutesValue: Locator;



  constructor(page: Page) {
    this.page = page;
    this.warehouseLabel = page.getByText('Warehouse');
    this.warehouseDropdown = page.locator('button[role="combobox"]');
    this.dashboardNavLink = page.getByText('Dashboard', { exact: true }).first();
    this.datePickerButton = page.locator('div:has-text("Select date") button');

    this.standardRoutesOverview = page
      .locator('div')
      .filter({ has: page.getByText('Standard Routes Overview', { exact: true }) })
      .first();

    this.standardTotalRoutesValue = this.standardRoutesOverview
      .locator('p')
      .filter({ hasText: /^\d+$/ })
      .first();

    this.standardOnTimeRoutesValue = this.standardRoutesOverview
      .locator('div')
      .filter({ has: this.page.getByText('On-time Routes', { exact: true }) })
      .locator('p')
      .filter({ hasText: /^\d+$/ })
      .first();

    this.standardDelayedRoutesValue = this.standardRoutesOverview
      .locator('div')
      .filter({ has: this.page.getByText('Delayed Routes', { exact: true }) })
      .locator('p')
      .filter({ hasText: /^\d+$/ })
      .first();

    this.standardDispatchedRoutesValue = this.standardRoutesOverview
      .locator('div')
      .filter({ has: this.page.getByText('Dispatched Routes', { exact: true }) })
      .locator('p')
      .filter({ hasText: /^\d+$/ })
      .first();
  }

  async gotoDashboard() {
    await this.dashboardNavLink.waitFor({ state: 'visible', timeout: 30000 });
    await this.dashboardNavLink.click();
    console.log('Navigating to Dashboard...');
  }


  async selectWarehouse(warehouseName: string) {
    await this.warehouseDropdown.click();
    const option = this.page.locator('li, div, button, [role="option"], [role="menuitem"]').filter({ hasText: new RegExp(`^${warehouseName.replace(/\s+/g, '\\s*')}$`, 'i') }).first();
    await option.waitFor({ state: 'visible', timeout: 15000 });
    await option.click();
    await expect(this.warehouseDropdown).toContainText(new RegExp(warehouseName.replace(/\s+/g, '\\s*'), 'i'), {timeout: 15000,});
  }


  async waitForDashboard() {
    await expect(this.page.locator('body')).toContainText('Dashboard', { timeout: 30000 });
    await expect(this.warehouseLabel).toBeVisible({ timeout: 30000 });
    await this.selectWarehouse('Deliverit Gurugram');
    await expect(this.warehouseDropdown).toContainText('Deliverit Gurugram', { timeout: 15000 });
  }

  
  async selectDate(day: number, month: string) {
    await this.page.locator('svg.lucide-calendar').click();
    const monthMap: Record<string, number> = {January: 0,February: 1,March: 2,April: 3,May: 4,June: 5,July: 6,August: 7,September: 8,October: 9,November: 10,December: 11,};
    const currentMonth = new Date().getMonth();
    const targetMonth = monthMap[month];
    const diff = currentMonth - targetMonth;
    for (let i = 0; i < diff; i++) {
    await this.page.locator('button').filter({has: this.page.locator('svg.lucide-chevron-left'),}).click();
    }
    await this.page.locator(`text="${day}"`).last().click();
    console.log(`Selected Date: ${day}/${month}`);
  }

  //UI end store totalRoutes count from the dashboard page 
  async getStandardTotalRoutesValue() 
  {
    return await this.standardTotalRoutesValue.textContent();
  }
  //DB end fetch totalRoutes count from the database
  async getJobsFromDB() 
  {
    const jobs = await DBUtils.getSingleRecord<{ count: string }>(
      `
      SELECT COUNT(*) AS count
      FROM routes
      WHERE created_at >= (DATE '2026-09-30' - INTERVAL '5 hours 30 minutes')
        AND created_at <  (DATE '2026-09-30' + INTERVAL '1 day' - INTERVAL '5 hours 30 minutes')
        AND warehouse_id = 6
        AND delivery_type = 1
      `
    );

    console.log('===== DATABASE JOBS RESULT =====');
    console.log(jobs);
    console.log('====================================');

    return jobs;
  }

    //UI end store onTimeRoutes count from the dashboard page
   async getOnTimeRoutesValue() {
    return await this.standardOnTimeRoutesValue.textContent();
  }
    //DB end fetch onTimeRoutes count from the database
   async getOnTimeRoutesCount() {
    const onTimeRoutes = await DBUtils.getSingleRecord<{ count: string }>(
      `
      SELECT COUNT(*) AS count
      FROM routes
      WHERE created_at >= (DATE '2026-09-30' - INTERVAL '5 hours 30 minutes')
        AND created_at <  (DATE '2026-09-30' + INTERVAL '1 day' - INTERVAL '5 hours 30 minutes')
        AND warehouse_id = 6
        AND isdelay = false
      `
    );

    console.log('===== ON TIME ROUTES RESULT =====');
    console.log(onTimeRoutes);
    console.log('==================================');

    return onTimeRoutes;
  }
   //UI end store delayedRoutes count from the dashboard page
  async getDelayedRoutesValue() {
  return await this.standardDelayedRoutesValue.textContent();
}
  //DB end fetch delayedRoutes count from the database
  async getDelayedRoutesCount() {
    const delayedRoutes = await DBUtils.getSingleRecord<{ count: string }>(
      `
      SELECT COUNT(*) AS count
      FROM routes
      WHERE created_at >= (DATE '2026-09-30' - INTERVAL '5 hours 30 minutes')
        AND created_at <  (DATE '2026-09-30' + INTERVAL '1 day' - INTERVAL '5 hours 30 minutes')
        AND warehouse_id = 6
        AND isdelay = true
      `
    );

    console.log('===== DELAYED ROUTES RESULT =====');
    console.log(delayedRoutes);
    console.log('==================================');

    return delayedRoutes;
  }

   //UI end store totalRoutes count from the dashboard page 
  /*async getStandardDispatchedRoutesValue() 
  {
    return await this.standardDispatchedRoutesValue.textContent();
  }
  //DB end fetch totalRoutes count from the database
  async getDispatchedRoutesCount() 
  {
    const dispatchedRoutes = await DBUtils.getSingleRecord<{ count: string }>(
      `
      SELECT COUNT(*) AS count
      FROM route_tasks
      WHERE created_at >= (DATE '2026-09-30' - INTERVAL '5 hours 30 minutes')
        AND created_at <  (DATE '2026-09-30' + INTERVAL '1 day' - INTERVAL '5 hours 30 minutes')
        AND delivery_type = 1
        AND status = 'ACCEPTED'
      `
    );

    console.log('===== Dispatched Routes RESULT =====');
    console.log(dispatchedRoutes);
    console.log('====================================');

    return dispatchedRoutes;
  }*/





}
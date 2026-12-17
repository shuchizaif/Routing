import { expect, type Locator, type Page } from '@playwright/test';
import { DBUtils } from '../utils/DBUtils';
import { BasePage } from './BasePage';

export interface DelayedRouteData {
  routeName: string;
  clusterName: string;
  daName: string;
  daContact: string;
  totalOrders: string;
  deliveredOrders: string;
  delayedOrders: string;
  delayTime: string;
  orderType: string;
  actions: string;
}

export interface DelayedRoutesData {
  standardRoutes: DelayedRouteData[];
  quickRoutes: DelayedRouteData[];
}

export class DashboardPage extends BasePage
{
  private delayedRoutesPromise?: Promise<DelayedRoutesData>;

  constructor(page: Page)
  {
    super(page);
  }
  //Locators
  private readonly dashboardNavLink = this.page.getByText('Dashboard', { exact: true }).first();
  private readonly datePickerButton = this.page.locator('div:has-text("Select date") button');
  private readonly standardRoutesOverview = this.page.locator( "//div[@class='tracking-tight text-sm font-semibold' and text()='Standard Routes Overview']");
  private readonly standardTotalRoutes = this.page.locator("//div[@class='flex flex-col flex-1 min-w-[120px] rounded-lg border px-4 py-3 relative transition-colors border-[#E2E8F0] bg-white ']");
  private readonly standardOnTimeRoutes= this.page.locator("//div[@class='flex flex-col flex-1 min-w-[120px] rounded-lg border px-4 py-3 relative transition-colors border-[#E2E8F0] bg-white '][2]");
  private readonly standardDispatchedRoutes = this.page.locator("//div[@class='flex flex-col flex-1 min-w-[120px] rounded-lg border px-4 py-3 relative transition-colors border-[#E2E8F0] bg-white '][3]")
  private readonly standardDelayedRoutes = this.page.locator("//div[@class='flex flex-col flex-1 min-w-[120px] rounded-lg border px-4 py-3 relative transition-colors border-[#E2E8F0] bg-white cursor-pointer hover:border-gray-300']")
  private readonly standardAwaitingDispatchedRoutes= this.page.locator("//div[@class='flex flex-col flex-1 min-w-[120px] rounded-lg border px-4 py-3 relative transition-colors border-[#E2E8F0] bg-white '][4]")
  private readonly standardCompletedRoutes = this.page.locator("//div[@class='flex flex-col flex-1 min-w-[120px] rounded-lg border px-4 py-3 relative transition-colors border-[#E2E8F0] bg-white '][5]")
  private readonly table = this.page.locator('table');
  
  
  private readonly quickTotalOrders = this.page.locator("//div[@class='flex flex-col flex-1 min-w-[120px] rounded-lg border px-4 py-3 relative transition-colors border-[#E2E8F0] bg-white ']");
  private readonly quickOrdersDelivered = this.page.locator("(//div[@class='flex flex-col flex-1 min-w-[110px] rounded-lg border border-[#E2E8F0] bg-muted/30 px-4 py-3 transition-colors '])[2]")
  private readonly quickOutForDeliveryOrders = this.page.locator("(//div[@class='flex flex-col flex-1 min-w-[110px] rounded-lg border border-[#E2E8F0] bg-muted/30 px-4 py-3 transition-colors '])[3]")
  private readonly quickOrdersWatingForRouteCreation = this.page.locator("//div[@class='flex flex-col flex-1 min-w-[110px] rounded-lg border border-[#E2E8F0] bg-muted/30 px-4 py-3 transition-colors cursor-pointer hover:border-gray-300 hover:bg-muted/50']")
  private readonly standardTotalOrders = this.page.locator("(//div[@class='flex flex-col flex-1 min-w-[110px] rounded-lg border border-[#E2E8F0] bg-muted/30 px-4 py-3 transition-colors '])[4]");
  private readonly standardOrdersDelivered = this.page.locator("//div[@class='flex flex-col flex-1 min-w-[110px] rounded-lg border border-[#E2E8F0] bg-muted/30 px-4 py-3 transition-colors ']");

  
  
  async gotoDashboard() {
    await this.dashboardNavLink.waitFor({ state: 'visible', timeout: 50000 });
    await this.dashboardNavLink.click();
    console.log('Navigating to Dashboard...');
  }

    async tableVisible()
     {
      const table = this.page.locator('table');
      console.log('Total tables:', await table.count());
   
     }

  
  async selectDate(day: number, month: string) 
  {
    await this.page.locator('svg.lucide-calendar').click();
    const monthMap: Record<string, number> = {January: 0,February: 1,March: 2,April: 3,May: 4,June: 5,July: 6,August: 7,September: 8,October: 9,November: 10,December: 11,};
    const currentMonth = new Date().getMonth();
    const targetMonth = monthMap[month];
    const diff = currentMonth - targetMonth;
    for (let i = 0; i < diff; i++) 
      {
    await this.page.locator('button').filter({has: this.page.locator('svg.lucide-chevron-left'),}).click();
    }
    await this.page.locator(`text="${day}"`).last().click();
    console.log(`Selected Date: ${day}/${month}`);
  }

  //UI end store totalRouteslabel and totalRoutes value from the dashboard page
  private metricCard(label: string, overviewIndex = 0): Locator {
    return this.page.getByText(label, { exact: true })
      .nth(overviewIndex)
      .locator('xpath=ancestor::div[contains(@class,"rounded-lg")][1]');
  }

  private async readMetric(label: string, overviewIndex = 0): Promise<number> {
    const card = this.metricCard(label, overviewIndex);
    await expect(card).toBeVisible();
    const text = await card.textContent();
    const count = Number(text?.match(/\d+/)?.[0] || '0');
    return count;
  }

  async readStandardTotalRouteCount(): Promise<number> {
    const count = await this.readMetric('Total Routes', 0);
    console.log(`Total Routes: ${count}`);
    return count;
  }

   async readStandardOnTimeRoutes(): Promise<number> {
    const count = await this.readMetric('On-time Routes', 0);
    console.log(`Standard OnTime Routes: ${count}`);
    return count;
  }

   async readStandardDispatchedRoutes():Promise<number> {
    const count = await this.readMetric('Dispatched Routes', 0);
    console.log(`Standard Dispatched Routes: ${count}`);
    return count;
  }

   async readStandardDelayedRoutes():Promise<number> {
    const count = await this.readMetric('Delayed Routes', 0);
    console.log(`Standard Delayed Routes: ${count}`);
    return count;
  }

   async readStandardAwaitingDelayedRoutes ():Promise<number> {
    const count = await this.readMetric('Awaiting Dispatch Routes', 0);
    console.log(`Standard Awaiting Dispatch Routes: ${count}`);
    return count;
  }

  async readStandardCompletedRoutes ():Promise<number> {
    const count = await this.readMetric('Completed Routes', 0);
    console.log(`Standard Completed Routes: ${count}`);
    return count;
  }

  async readquickTotalRoutes ():Promise<number> {
    const count = await this.readMetric('Total Routes', 1);
    console.log(`Quick Total Routes: ${count}`);
    return count;
  }

  async readquickOnTimeRoutes():Promise<number> {
    const count = await this.readMetric('On-time Routes', 1);
    console.log(`Quick OnTime Routes: ${count}`);
    return count;
  }

    async readquickDelayedRoutes():Promise<number> {
    const count = await this.readMetric('Delayed Routes', 1);
    console.log(`Quick Delayed Routes: ${count}`);
    return count;
  }

     async readquickDispatchedRoutes():Promise<number> {
    const count = await this.readMetric('Dispatched Routes', 1);
    console.log(`Quick Dispatched Routes: ${count}`);
    return count;
  }

  async readquickAwaitingDispatchedRoutes():Promise<number> {
    const count = await this.readMetric('Awaiting Dispatch Routes', 1);
    console.log(`Quick Awaiting Dispatched Routes: ${count}`);
    return count;
  }

   async readquickCompletedRoutes():Promise<number> {
    const count = await this.readMetric('Completed Routes', 1);
    console.log(`Quick Completed Routes: ${count}`);
    return count;
  }

  
async readDelayedRoutes(): Promise<DelayedRoutesData> {
    if (!this.delayedRoutesPromise) {
      this.delayedRoutesPromise = this.fetchDelayedRoutes();
    }

    return this.delayedRoutesPromise;
  }

  private async fetchDelayedRoutes(): Promise<DelayedRoutesData> {
    const rows = this.page.locator('table tbody tr');
    const rowCount = await rows.count();

    if (rowCount === 0) {
      console.log('No delayed routes available for this date.');
      return { standardRoutes: [], quickRoutes: [] };
    }

    const rowValues = await rows.evaluateAll((rows) =>
      rows.map((row) =>
        Array.from(row.querySelectorAll('td')).map((cell) =>
          cell.textContent?.trim() ?? ''
        )
      )
    );

    const standardRoutes: DelayedRouteData[] = [];
    const quickRoutes: DelayedRouteData[] = [];

    for (const values of rowValues) {
      if (values.length < 9) continue;

      const routeData: DelayedRouteData = {
        routeName: values[0],
        clusterName: values[1],
        daName: values[2],
        daContact: values[3],
        totalOrders: values[4],
        deliveredOrders: values[5],
        delayedOrders: values[6],
        delayTime: values[7],
        orderType: values[8],
        actions: values[9] ?? ''
      };

      if (routeData.orderType === 'Standard') {
        standardRoutes.push(routeData);
      } else if (routeData.orderType === 'Quick') {
        quickRoutes.push(routeData);
      }
    }

    console.log('Delayed route rows:', rowValues.length);
    return { standardRoutes, quickRoutes };
  }


  async readquickTotalOrders(): Promise<number> {
    const text = await this.standardTotalRoutes.nth(2).textContent();
    const count = Number(text?.match(/\d+/)?.[0] || "0");
    console.log(`Total Orders for Quick type were : ${count}`);
    return count;
  }
  

   async readquickTotalOrdersDelivered(): Promise<number> {
    const text = await this.quickOrdersDelivered.textContent();
    const count = Number(text?.match(/\d+/)?.[0] || "0");
    console.log(`Total Orders Delivered by Quick type were : ${count}`);
    return count;
  }

   async readquickOutForDeliveryOrders(): Promise<number> {
    const text = await this.quickOutForDeliveryOrders.textContent();
    const count = Number(text?.match(/\d+/)?.[0] || "0");
    console.log(`Total Quick Orders out for delivery were : ${count}`);
    return count;
  }


    
   async readquickOrdersWaitingForRouteCreation(): Promise<number> {
    const text = await this.quickOrdersWatingForRouteCreation.first().textContent();
    const count = Number(text?.match(/\d+/)?.[0] || "0");
    console.log(`Total Quick Orders waiting for Route Creation : ${count}`);
    return count;
  }


  async readquickwaitingforAgentAssignment(): Promise<number> {
    const text = await this.quickOrdersWatingForRouteCreation.nth(1).textContent();
    const count = Number(text?.match(/\d+/)?.[0] || "0");
    console.log(`Total Quick Orders Waiting for Agent Assignment : ${count}`);
    return count;
  }

 async readStandardTotalOrders(): Promise<number> {
    const text = await this.standardTotalOrders.nth(0).textContent();
    const count = Number(text?.match(/\d+/)?.[0] || "0");
    console.log(`Total Standard Orders in count : ${count}`);
    return count;
  }

  async readStandardOrdersDelivered(): Promise<number> {
    const text = await this.standardOrdersDelivered.nth(4).textContent();
    const count = Number(text?.match(/\d+/)?.[0] || "0");
    console.log(`Total Standard Orders that were delivered : ${count}`);
    return count;
  }
  
async readStandardOrdersOutForDelivery(): Promise<number> {
    const text = await this.standardOrdersDelivered.nth(5).textContent();
    const count = Number(text?.match(/\d+/)?.[0] || "0");
    console.log(`Total Standard Orders out for delivery: ${count}`);
    return count;
  }
  
    async readStandardOrdersWaitingForRouteCreation(): Promise<number> {
    const text = await this.quickOrdersWatingForRouteCreation.nth(2).textContent();
    const count = Number(text?.match(/\d+/)?.[0] || "0");
    console.log(`Total Standard Orders waiting for Route Creation : ${count}`);
    return count;
  }

 async readStandardwaitingforAgentAssignment(): Promise<number> {
    const text = await this.quickOrdersWatingForRouteCreation.nth(3).textContent();
    const count = Number(text?.match(/\d+/)?.[0] || "0");
    console.log(`Total Standard Orders Waiting for Agent Assignment : ${count}`);
    return count;
  }

  
async readAllDashboardRoutes() {
  const standardRoutes = {
    totalRoutes: await this.readStandardTotalRouteCount(),
    onTimeRoutes: await this.readStandardOnTimeRoutes(),
     delayedRoutes: await this.readStandardDelayedRoutes(),
    dispatchedRoutes: await this.readStandardDispatchedRoutes(),
    awaitingDispatchRoutes: await this.readStandardAwaitingDelayedRoutes(),
    completedRoutes: await this.readStandardCompletedRoutes(),
  };

  const quickRoutes = {
    totalRoutes: await this.readquickTotalRoutes(),
    onTimeRoutes: await this.readquickOnTimeRoutes(),
    delayedRoutes: await this.readquickDelayedRoutes(),
    dispatchedRoutes: await this.readquickDispatchedRoutes(),
    awaitingDispatchRoutes: await this.readquickAwaitingDispatchedRoutes(),
    completedRoutes: await this.readquickCompletedRoutes(),
  };

  const standardOrders = {
    totalOrders: await this.readStandardTotalOrders(),
    delivered: await this.readStandardOrdersDelivered(),
    outForDelivery: await this.readStandardOrdersOutForDelivery(),
    waitingForRouteCreation:
      await this.readStandardOrdersWaitingForRouteCreation(),
    waitingForAgentAssignment:
      await this.readStandardwaitingforAgentAssignment(),
  };

  const quickOrders = {
    totalOrders: await this.readquickTotalOrders(),
    delivered: await this.readquickTotalOrdersDelivered(),
    outForDelivery: await this.readquickOutForDeliveryOrders(),
    waitingForRouteCreation:
      await this.readquickOrdersWaitingForRouteCreation(),
    waitingForAgentAssignment:
      await this.readquickwaitingforAgentAssignment(),
  };

  const delayedRoutes = await this.readDelayedRoutes();

  return {
    standardRoutes,
    quickRoutes,
    standardOrders,
    quickOrders,
    delayedRoutes,
  };
}



 /* async  getTotalStandardRoutesFromDB() {
  const job = await DBUtils.getSingleRecord<{ count: string }>(
    `
    SELECT COUNT(*) AS count
    FROM jobs
    WHERE created_at >= (DATE '2026-10-22' - INTERVAL '5 hours 30 minutes')
      AND created_at <  (DATE '2026-10-22' + INTERVAL '1 day' - INTERVAL '5 hours 30 minutes')
      AND warehouse_id = 1
      AND order_delivery_type = 1
    `
  );

  return job;
}

    //UI end store onTimeRoutes count from the dashboard page
   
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
  
  //DB end fetch delayedRoutes count from the database
  async getDelayedRoutesCount() {
    const delayedRoutes = await DBUtils.getSingleRecord<{ count: string }>(
      `
      SELECT COUNT(*) AS count
      FROM routes
      WHERE created_at >= (DATE '2026-09-30' - INTERVAL '5 hours 30 minutes')
      AND created_at <  (DATE '2026-10-22' + INTERVAL '1 day' - INTERVAL '5 hours 30 minutes')
      AND warehouse_id = 1
      AND order_delivery_type = 2
    `
  );

  return job;
}
}

    //UI end store onTimeRoutes count from the dashboard page
   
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
  
  //DB end fetch totalRoutes count from the database
  /*async getDispatchedRoutesCount() 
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
  }
}*/

   


    
}

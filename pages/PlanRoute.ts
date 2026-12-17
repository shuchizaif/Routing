import { expect, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PlanRoutePage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    // ---------------- LOCATORS ----------------

    private readonly planRouteTab =
        this.page.locator("//img[@alt='Plan Routes']");

    private readonly Pagetitle =
        this.page.locator("//div[@class='flex items-center justify-between']/p[text()='Plan Routes']");

    private readonly noJobsFoundMessage = this.page.locator(
        "//div[@class='text-center' and normalize-space()='No Jobs Found...']");

    private readonly JobsCountText = this.page.locator(
        "//div[@class='flex items-center gap-2']/p[starts-with(normalize-space(), 'Jobs')]"
    );
    // Expand job using the chevron icon
    private readonly selectJobButton =
        this.page.locator('svg.lucide-chevron-down').first();

    private readonly excelDownloadButton = this.page.locator(
        "(//span[@role='button' and contains(@class,'gap-2') and contains(@class,'whitespace-nowrap') and contains(@class,'font-medium')])[1]"
    );

    private readonly jobAccordionHeading = this.page.locator(
        "(//h1[starts-with(normalize-space(), 'Job ')])[1]"
    );

    private readonly routeDetails = this.page.locator(
        "//p[@class='text-foreground font-sans leading-7 font-medium text-sm [&:not(:first-child)]:mt-0']"
    );

    private readonly searchInput = this.page.locator("//input[@placeholder='Search...']");
    private readonly filterButton = this.page.locator("//div[@class='relative w-fit']"); 
    private readonly vehicleNameFilterOption = this.page.locator("//span[text()='vehicleName']");
    private readonly firstOrderId= this.page.locator("((//span[@class='font-semibold text-sm'])[1])");
    private readonly applyFilterButton = this.page.locator("//button[text()='Apply Filter']")
    private readonly firstRouteWeight = this.page.locator("//p[@class='font-sans text-sm text-muted-foreground' and contains(., 'kg')]");
    private readonly totalOrdersWeight = this.page.locator("//div[@class='flex items-center gap-1.5' and contains(., ' kg')]");
    
    private readonly orderToMove = this.page.locator("");
    private readonly firstOrderPosition = this.page.locator("");
    
    //ACTION METHODS
    async openPlanRoutePage() {

        await expect(this.planRouteTab).toBeVisible({
            timeout: 30000
        });

        await this.planRouteTab.click();
        console.log('Clicked on Plan Routes tab');
    }


    async verifyPlanRoutePageTitle(): Promise<void> {
        await expect(this.Pagetitle).toBeVisible();
        const pageTitle = await this.page.title();
        console.log("Plan Route Page Title is:", pageTitle);
    }

    async verifyPlanRouteJobs(): Promise<string> {

        try {
            await this.JobsCountText.waitFor({
                state: 'visible',
                timeout: 15000
            });

            const jobsText = await this.JobsCountText.textContent();
            const jobsCount = Number(jobsText?.match(/\d+/)?.[0]);
            console.log(`Jobs available: ${jobsText}`);
            console.log(`Total Jobs: ${jobsCount}`);
            return "JOBS FOUND";

        } catch {

            if (await this.noJobsFoundMessage.isVisible()) {
                console.log("No Jobs Found on Plan Route page");
                return "NO JOBS FOUND";
            }
            return "UNKNOWN";
        }
    }

    async excelDownload(): Promise<string> {

        await expect(this.excelDownloadButton).toBeVisible({
            timeout: 15_000,
        });
        console.log('Excel Download button is visible');
        const downloadPromise = this.page.waitForEvent('download');
        await this.excelDownloadButton.first().click();
        const download = await downloadPromise;
        const fileName = download.suggestedFilename();
        const filePath = `downloads/${fileName}`;
        await download.saveAs(filePath);
        console.log(`Excel file downloaded and saved as: ${filePath}`);
        return filePath;
    }

    async clickAccordianJob(): Promise<void> {
        await expect(this.jobAccordionHeading).toBeVisible({
            timeout: 20_000,
        });
        console.log('Job accordion heading is visible');
        await this.jobAccordionHeading.click();
        console.log('Clicked on Job accordion heading');
    }

    async getFirstOrderId(): Promise<string> {

    await expect(this.routeDetails).toBeVisible({ timeout: 20_000,});
    console.log('Route Details are visible');
    await this.routeDetails.click();
    console.log('Clicked on Route Details');
    await expect(this.firstOrderId).toBeVisible({timeout: 20_000,});
    const firstOrderId = await this.firstOrderId.innerText();
    console.log('First Order ID fetched :', firstOrderId);
    return firstOrderId;
}

   async fetchAndSearchFirstOrderId(): Promise<string> {

    await expect(this.firstOrderId).toBeVisible({timeout: 20_000,});
    const orderId = await this.firstOrderId.innerText();
    await expect(this.searchInput).toBeVisible();
    await this.searchInput.fill(orderId);
    console.log('Order ID entered in search input:', orderId);
    return orderId;
   }

    async pauseForDebug(milliseconds: number = 3000): Promise<void> {
    await this.page.waitForTimeout(milliseconds);
}

   async selectVehicleNameFilter(): Promise<void> {

    // Click Filter button
    await expect(this.filterButton).toBeVisible({
        timeout: 15_000,
    });

    await this.filterButton.click();

    console.log('Clicked Filter button');

    // Select Vehicle Name radio option
    await expect(this.vehicleNameFilterOption).toBeVisible({
        timeout: 10_000,
    });
    await this.vehicleNameFilterOption.click();
    console.log('Selected Vehicle Name filter option');
     await expect(this.applyFilterButton).toBeVisible({
        timeout: 10_000,
    });
    await this.applyFilterButton.click();
    console.log('Clicked Apply Filter button');
}

 async fetchAndSearchVehicleName(): Promise<string> {

    await expect(this.routeDetails).toBeVisible({timeout: 20_000,});
    const vehicleName = await this.routeDetails.innerText();
    await expect(this.searchInput).toBeVisible();
    await this.searchInput.fill(vehicleName);
    console.log('Vehicle Name entered in search input:', vehicleName);
    return vehicleName;
   }

    async verifyRouteWeight(): Promise<void> {

    // Fetch selected route weight
    await expect(this.firstRouteWeight.first()).toBeVisible({
        timeout: 20_000,
    });

    const routeWeightText = await this.firstRouteWeight.first().innerText();

    const routeWeightMatch = routeWeightText.match(/([\d,.]+)\s*kg/);

    if (!routeWeightMatch) {
        throw new Error('Selected route weight not found');
    }

    const routeWeight = Number(routeWeightMatch[1].replace(/,/g, ''));

    console.log('Selected Route Weight:', routeWeight);

    // Fetch all order weights
    const orderWeightsText = await this.totalOrdersWeight.allInnerTexts();

    if (orderWeightsText.length === 0) {
        throw new Error('No order weights found');
    }

    const orderWeights = orderWeightsText.map(text => {
        const match = text.match(/([\d,.]+)\s*kg/);

        if (!match) {
            throw new Error(`Invalid order weight: ${text}`);
        }

        return Number(match[1].replace(/,/g, ''));
    });

    // console.log('Individual Order Weights:', orderWeights);

    // Calculate total weight of all orders
    const totalWeight = orderWeights.reduce(
        (sum, weight) => sum + weight,0);

    console.log('Total Orders Weight:', totalWeight);

    // Compare route weight with total order weight
    if (routeWeight === totalWeight) {

        console.log('PASS: Route weight matches total orders weight');

    } else {

        console.log('FAIL: Route weight does not match total orders weight');

        console.log(
            `Difference: ${Math.abs(routeWeight - totalWeight)} kg`
        );

        expect(routeWeight).toBe(totalWeight);
    }
}
     async moveOrderToFirstPosition(): Promise<void> 
     {



     }

   async clickEditChangesButton(): Promise<void> 
   {

    
   }

   async updateDispatchTime(): Promise<void>
   {


   }

    async saveChanges(): Promise<void>
    {


    }

    async verifyUpdatedDispatchTime(): Promise<void>
    {

    
    
    }

    async clickExcelDownload(): Promise<void>
    {


    }




}
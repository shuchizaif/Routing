import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CreateRouteNoClusterPage extends BasePage
{
  constructor(page: Page)
  {
    super(page);
  }

  private readonly header = this.page.getByText('Create Route CU', { exact: true });
  private readonly createRouteTab = this.page.getByRole('button').filter({
    has: this.page.getByText('Create Route (CU)', { exact: true }),
  });
private readonly filterButton = this.page.locator(
    "//button[.//img[contains(@src,'filterIcon.png')]]"
).first();

  private readonly quickDeliveryRadioButton= this.page.locator("//span[text()='Quick']");
 private readonly applyFilterButton = this.page.getByRole('button', {
    name: 'Apply Filter',
    exact: true,
  });
  private readonly searchOrderId = this.page.getByPlaceholder('Search by order id');
  private readonly unselectAllOrderCheckbox = this.page.locator("//div[@class='flex items-center gap-1']/button[@type='button' and @role='checkbox']");
  private readonly orderCheckboxes = this.page.locator( "//button[@type='button' and @role='checkbox']");
  private readonly orderLabels = this.page.locator('label[for^="order-"]');
  private readonly createRouteButton = this.page.getByRole('button', { name: 'Create Route', exact: true });
  private readonly successToast = this.page.getByRole('alert');
  private readonly OrderweightText = this.page.locator("(//span[@class='text-[#7A7A7A] text-xs inline-flex self-baseline gap-2'or text()='267.020'])[1]");
  private readonly paginationNextButton= this.page.locator("//a[@aria-label='Go to next page'])[2]");
  private readonly unselectAllVehiclesCheckbox= this.page.locator("//span[text()='Vehicles']")
  private readonly vehicleCount = this.page.locator('p.text-sm').filter({ hasText: 'Vehicles' });
  private readonly vehicleCards = this.page.locator('label[for^="vehicle-"]').locator('xpath=ancestor::div[contains(@class,"rounded-xl")][1]');
  
  
  async goto() {
    await this.page.goto('https://ambitious-mushroom-0d5772d00.7.azurestaticapps.net/create-CU-route');
    await this.waitForPage();
    console.log(' successfully.');
  }

  async openCreateRouteCuTab() {
     await this.createRouteTab.click();
  }

  async waitForPage(): Promise<void> {
    await expect(this.createRouteTab).toBeVisible({ timeout: 15000 });
  }

 async unselectAllOrders()
  {
    
    await this.unselectAllOrderCheckbox.click();
    console.log('All orders unselected');
  }

  async selectFewStandardOrdersAllVehicles()
  {
    await this.unselectAllOrders();
      const totalOrders = await this.orderCheckboxes.count();

    console.log(`Total orders available: ${totalOrders}`);

    if (totalOrders < 2) {
        throw new Error(`Expected at least 2 orders, but found ${totalOrders}`);
    }

    for (let i = 0; i < 2; i++) {

        const checkbox = this.orderCheckboxes.nth(i);

        await checkbox.click();

        console.log(`Order ${i + 1} checkbox selected`);
    }
  }
       async copyFirstOrderIdAndSearch() 
  {
  // Capture the first order ID
  const orderidcaptured = (await this.page.locator('label[for^="order-"]').first().innerText()).trim();
  await this.searchOrderId.fill(orderidcaptured);
  console.log(`Order ID "${orderidcaptured}" copied and entered in the Search by Order ID field.`);
  //await this.page.waitForTimeout(1000); 
  await this.searchOrderId.clear();
  console.log('Search by Order ID field cleared.');
  
}

  async clickCreateRouteButton(): Promise<void> {
    //await expect(this.createRouteButton).toBeEnabled({ timeout: 30000 });
    await this.createRouteButton.click();
    console.log('Create Route button clicked');
  }

  async selectQuickDeliverytype()
  {
    this.filterButton.click();
    console.log('Delivery Type filter opened');
    await this.quickDeliveryRadioButton.click();
    console.log('Quick delivery type selected');
    await this.applyFilterButton.click();
    console.log('Apply Filter button clicked');
    

  }

  async selectAllQuickAllVehicles()
  {
    await this.clickCreateRouteButton();
    console.log('Routes created for All Quick orders selecting  all vehicles');
  }

   async reload(): Promise<void> {
    await this.page.reload();
    await this.page.waitForLoadState('domcontentloaded');
    console.log('Page reloaded successfully');
}
}
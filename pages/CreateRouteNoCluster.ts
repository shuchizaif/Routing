import { expect, type Locator, type Page } from '@playwright/test';

export class CreateRouteNoClusterPage 
{
  readonly page: Page;
  readonly header: Locator;
  //readonly warehouseDropdown: Locator;
  readonly createRouteTab: Locator;
  readonly activeCheckbox: Locator;
  readonly CreateRouteButton: Locator;
  readonly SearchOrderId: Locator;
  readonly firstOrder: Locator;
  readonly allVehiclesCheckbox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.getByText('Create Route CU', { exact: true });
    //this.warehouseDropdown = page.locator('button[role="combobox"]');
    this.createRouteTab = page.getByText("Create Route (CU)");
    this.activeCheckbox = page.getByRole('checkbox').and(page.locator('#active')).first();
    this.CreateRouteButton = this.page.getByRole('button', {name: 'Create Route',exact: true});
    this.firstOrder =  this.page.locator('label[for^="order-"]').first();
    this.SearchOrderId = this.page.getByPlaceholder('Search by Order ID');
    this.allVehiclesCheckbox = this.page.getByRole('checkbox').and(page.locator('#allVehicles')).first();
  }

  async goto() {
    await this.page.goto('https://ambitious-mushroom-0d5772d00.7.azurestaticapps.net/create-CU-router');
    await this.waitForPage();
    console.log(' successfully.');
  }

  async openCreateRouteCuTab() {
    await this.page.getByText('Create Route', { exact: false }).first().click();
    await this.createRouteTab.click();
  }

  async waitForPage() {
    await expect(this.header).toBeVisible();
    await expect(this.createRouteTab).toBeVisible();
  }

  async unselectAllOrders()
  {
    
    await this.activeCheckbox.click();
  }

  async CreateRoute() {
   const createRouteButton = await this.CreateRouteButton.getByText('Create Route');
   console.log('Create Route button text:', await createRouteButton.textContent());
  }

  async copyFirstOrderId() 
  {
  const firstOrderId = await this.page
    .locator('label[for^="order-"]')
    .first()
    .innerText();

  const orderidcaptured = firstOrderId.trim();

  console.log('First order ID:', orderidcaptured);

  return orderidcaptured;
}

async copyFirstOrderIdAndSearch() {
  // Capture the first order ID
  const orderidcaptured = (await this.page.locator('label[for^="order-"]').first().innerText()).trim();
  await this.SearchOrderId.fill(orderidcaptured);
  await this.page.waitForTimeout(1000); 
  await this.SearchOrderId.clear();
   await this.page.pause();
}
 
async selectFewOrdersAllVehicles()
{
 {  // Select the first order
  const orderLabels = this.page.locator('label[for^="order-"]');

  const totalOrders = await orderLabels.count();

  if (totalOrders < 2) {
    throw new Error(`Expected at least 2 orders, but found ${totalOrders}`);
  }

  for (let i = 0; i < 2; i++) {
    const checkboxId = await orderLabels.nth(i).getAttribute('for');

    if (!checkboxId) {
      throw new Error(`Could not find checkbox ID for order ${i + 1}`);
    }

    const orderCheckbox = this.page.locator(`#${checkboxId}`);

    if (!(await orderCheckbox.isChecked())) {
      await orderCheckbox.check();
    }
  }

  console.log('First two orders selected successfully.');

  // Select all vehicles
  const vehicleCheckboxes = this.page.locator('YOUR_VEHICLE_CHECKBOX_LOCATOR');

  const totalVehicles = await vehicleCheckboxes.count();

  if (totalVehicles === 0) {
    throw new Error('No vehicle checkboxes found on the page.');
  }

  for (let i = 0; i < totalVehicles; i++) {
    const vehicleCheckbox = vehicleCheckboxes.nth(i);

    if (!(await vehicleCheckbox.isChecked())) {
      await vehicleCheckbox.check();
    }
  }

  console.log(`${totalVehicles} vehicles selected successfully.`);

  // Click the final Create Route button
  await this.page.getByRole('button', {
    name: 'Create Route',
    exact: true
  }).click();

  console.log('Create Route button clicked.');

  // Verify success popup
  await this.CreateRouteButton.click();
  await this.page.getByText('Job is created successfully', {
    exact: true
  }).waitFor({
    state: 'visible',
    timeout: 15000
  });

  console.log('Job is created successfully.');
}




}
  
  }


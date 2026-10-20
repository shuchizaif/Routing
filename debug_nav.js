const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://ambitious-mushroom-0d5772d00.7.azurestaticapps.net/login');
  await page.getByLabel(/email|username|e-mail/i).first().fill('deepak.vats@Route.com');
  await page.getByLabel(/password/i).first().fill('Deliverit@2026');
  await page.locator('button').filter({ hasText: /sign in|login|log in/i }).first().click();
  await page.waitForTimeout(15000);
  const texts = await page.locator('body').allInnerTexts();
  console.log(texts[0]);
  const navItems = await page.locator('a, button, [role="tab"], [role="menuitem"], li').evaluateAll(nodes => nodes.map(n => ({ tag: n.tagName, text: (n.textContent || '').trim(), className: n.className, role: n.getAttribute('role') }))); 
  console.log(JSON.stringify(navItems.filter(x => /Create|Route|Dashboard|Menu|Side/.test(x.text) || x.role), null, 2).slice(0, 5000));
  await browser.close();
})();

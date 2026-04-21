import {test,chromium} from '@playwright/test';
test('testcase2', async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame");
  await page.waitForTimeout(1000);
  await page.click("(//a[text()='CheatSheets'])[1]");
  await page.waitForTimeout(1000);
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click("//a[text()='SQL Cheat Sheet']")
  ]);
  await newPage.waitForTimeout(1000);
  console.log(await newPage.locator("(//span[@class='has-inline-color has-very-dark-gray-color'])[1]").innerText());
  await newPage.waitForTimeout(1000);
  await newPage.close();
  await browser.close();
});
import { test, expect } from '@playwright/test';
test("verify the page",async({page})=>{
      test.setTimeout(60000);
    await page.goto("https://www.google.com/")
    await expect( page.locator(".lnXdpd")).toBeVisible();
    const searchBoxByName = page.locator('textarea[name="q"], input[name="q"]');
    await expect(searchBoxByName).toBeVisible();
    await page.goto('https://onecognizant.cognizant.com/Home');
    await page.getByRole('button', { name: 'TruTime' }).first().click();
    await page.waitForTimeout(3000);    
});
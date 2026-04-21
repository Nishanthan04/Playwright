import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test.describe('@smoke Smoke Test – Amazon Mobile Search', () => {

  test('Verify search results are displayed', async ({ page }, testInfo) => {

    await test.step('Navigate to Amazon homepage', async () => {
      await page.goto('https://www.amazon.in/');
      await expect(page).toHaveTitle(/Amazon.in/);

      // 📸 Take screenshot
      await page.screenshot({ path: "screenshots/homepage.png"});

      // 📌 Attach screenshot to HTML report
      await testInfo.attach('Amazon Homepage Screenshot', {
        path: "screenshots/homepage.png",
        contentType: 'image/png',
      });
    });

    await test.step('Search for mobile smartphones under 30000', async () => {
      await page.fill('[name="field-keywords"]', 'mobile smartphones under 30000');
      await page.keyboard.press('Enter');

      const screenshotPath = path.join('screenshots', 'search_results.png');
      await page.screenshot({ path: "screenshots/search_results.png" });

      await testInfo.attach('Search Results Screenshot', {
        path: "screenshots/search_results.png",
        contentType: 'image/png',
      });
    });

    await test.step('Verify search results are displayed', async () => {
      const header = page.locator('h2.a-size-base');
      await expect(header).toBeVisible();

      const actualText = await header.innerText();
      expect(actualText).toMatch(
        /^\d+-\d+ of (over|more than)?\s*[\d,]+ results? for "?mobile smartphones under 30000"?$/i
      );
 await page.waitForLoadState('domcontentloaded');
      const screenshotPath = path.join('screenshots', 'results_verified.png');
      await page.screenshot({ path: "screenshots/results_verified.png" });

      await testInfo.attach('Results Verification Screenshot', {
        path: "screenshots/results_verified.png",
        contentType: 'image/png',
      });
    });

  });

});
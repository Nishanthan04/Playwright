import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
// test.setTimeout(120000);

test.describe('Regression Test – Amazon Mobile Search @regression', () => {

  test('Search, filter, add to cart and export product data', async ({ page }, testInfo) => {

    // page.setDefaultTimeout(60000);

    // 📁 Base paths

    // 1️⃣ Navigate
    await test.step('Navigate to Amazon homepage', async () => {
      await page.goto('https://www.amazon.in/');
      await expect(page).toHaveTitle(/Amazon.in/);
      await page.screenshot({ path: "Amazon/homepage.png"});

      // 📌 Attach screenshot to HTML report
      await testInfo.attach('Amazon Homepage Screenshot', {
        path: "Amazon/homepage.png",
        contentType: 'image/png',
      });
    });

    // 2️⃣ Search
    await test.step('Search for mobiles under 30000', async () => {
      await page.fill('[name="field-keywords"]', 'mobile smartphones under 30000');
      await page.keyboard.press('Enter');

      await page.waitForSelector('div[data-component-type="s-search-result"]');
      await page.screenshot({ path: "Amazon/search_results.png"});

      // 📌 Attach screenshot to HTML report
      await testInfo.attach('Amazon Search Results Screenshot', {
        path: "Amazon/search_results.png",
        contentType: 'image/png',
      });
    });

    // 3️⃣ Sort
    await test.step('Sort results by Newest Arrivals', async () => {
      await page.locator('#a-autoid-0-announce').click();
      await page.getByRole('option', { name: 'Newest Arrivals' }).click();
      await page.waitForLoadState('domcontentloaded');
      await page.screenshot({ path: "Amazon/sorted_results.png"});

      // 📌 Attach screenshot to HTML report
      await testInfo.attach('Amazon Sorted Results Screenshot', {
        path: "Amazon/sorted_results.png",
        contentType: 'image/png',
      });
    });

    // 4️⃣ Apply filters
    await test.step('Apply filters', async () => {
      await page.locator('li[id^="p_123"] a:has-text("Samsung")').click();
      await page.locator('li[id^="p_n_g-1003495121111"] a:has-text("8 to 9.9 GB")').click();
          // expect(page.locator('li[id^="p_n_g-1003492455111"] a:has-text("256 GB")')).toBeVisible();
      // await page.locator('li[id^="p_n_g-1003492455111"] a:has-text("256 GB")').click();

      await page.locator(
        'li[id^="p_n_is_cod_eligible"] a:has-text("Eligible for Pay On Delivery")'
      ).click();
      await page.waitForLoadState('domcontentloaded');
 await page.screenshot({ path: "Amazon/filters_applied.png"});

      // 📌 Attach screenshot to HTML report
      await testInfo.attach('Amazon Filters Applied Screenshot', {
        path: "Amazon/filters_applied.png",
        contentType: 'image/png',
      });
    });

    // 5️⃣ Add to cart
    await test.step('Add first product to cart', async () => {
      await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await page.waitForLoadState('domcontentloaded');
 await page.screenshot({ path: "Amazon/added_to_cart.png"});

      // 📌 Attach screenshot to HTML report
      await testInfo.attach('Amazon Added to Cart Screenshot', {
        path: "Amazon/added_to_cart.png",
        contentType: 'image/png',
      });   
    });

    // 6️⃣ Extract product data
    // await test.step('Extract multiple product details', async () => {

    //  await page.waitForLoadState('load');
    //    const productCards = page.locator(
    //      'div[data-component-type="s-search-result"]'
    //    );
     
    //    const count = await productCards.count();
    //    console.log(`Total products found: ${count}`);
     
    //    const allProducts: any[] = [];
     
    //    for (let i = 0; i < count; i++) {
    //      const card = productCards.nth(i);
     
    //      // ✅ Device Name
    //      const deviceName = await card
    //        .locator('h2.a-size-medium span')
    //        .innerText()
    //        .catch(() => null);
     
    //      // ✅ Product URL
    //      const relativeUrl = await card
    //        .locator('h2.a-size-medium')
    //        .locator('xpath=ancestor::a')
    //        .getAttribute('href')
    //        .catch(() => null);
     
    //      const productUrl = relativeUrl
    //        ? `https://www.amazon.in${relativeUrl}`
    //        : null;
     
    //      // ✅ Price
    //      const price = await card
    //        .locator('span.a-price-whole')
    //        .first()
    //        .innerText()
    //        .catch(() => null);
     
    //      // ✅ Rating
    //      const rating = await card
    //        .locator('i.a-icon-star-mini span.a-icon-alt')
    //        .first()
    //        .innerText()
    //        .catch(() => null);
     
    //      // ✅ Rating Count
    //      const ratingCount = await card
    //        .locator('a[href*="#customerReviews"] span')
    //        .first()
    //        .innerText()
    //        .catch(() => null);
     
    //      // ✅ Bought in past month
    //      const boughtText = await card
    //        .locator('span.a-size-base.a-color-secondary')
    //        .first()
    //        .innerText()
    //        .catch(() => null);
     
    //      // ✅ Delivery info
    //      const deliveryInfo = await card
    //        .locator('.udm-primary-delivery-message')
    //        .innerText()
    //        .catch(() => null);
     
    //      // ✅ Push only valid products (skip empty/sponsored blocks)
    //      if (deviceName && price) {
    //        allProducts.push({
    //          deviceName: deviceName.trim(),
    //          price: `₹${price}`,
    //          rating,
    //          ratingCount,
    //          boughtInPastMonth: boughtText,
    //          deliveryInfo,
    //          productUrl
    //        });
    //      }
    //    }
     
    //    // ✅ Write all products to JSON file
    //    fs.writeFileSync(
    //      'amazon_devices.json',
    //      JSON.stringify(allProducts, null, 2),
    //      'utf-8'
    //    );
     
    //    console.log('✅ All device details saved to amazon_devices.json');
    //  });
     // await takeScreenshot(page, testInfo, projectScreenshots, resultScreenshots, 'data_extracted');
    });

  });


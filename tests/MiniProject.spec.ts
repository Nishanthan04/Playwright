import { test, expect } from '@playwright/test';
import fs from 'fs';

test('Online Mobile Search', async ({ page }) => {

  await test.step('Navigate to Amazon homepage', async () => {
    // page.setDefaultTimeout(60000);

    await page.goto('https://www.amazon.in/');
    await expect(page).toHaveTitle(
      'Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in'
    );
  });

  await test.step('Search for mobile smartphones under 30000', async () => {
    await page.fill('[name="field-keywords"]', 'mobile smartphones under 30000');
    await page.locator('input[value="Go"]').click();

    const header = page.locator('h2.a-size-base');
    await expect(header).toBeVisible();

    const actualText = await header.innerText();
    expect(actualText).toMatch(
      /^\d+-\d+ of (over|more than)?\s*[\d,]+ results? for "?mobile smartphones under 30000"?$/i
    );
  });

  await test.step('Sort results by Newest Arrivals', async () => {
    await page.locator('#a-autoid-0-announce').click();

    const options = page.locator('ul.a-nostyle.a-list-link li');
    await expect(options.first()).toBeVisible();

    await page.getByRole('option', { name: 'Newest Arrivals' }).click();

    const selectedSort = page.locator(
      '#a-autoid-0-announce span.a-dropdown-prompt'
    );
    await expect(selectedSort).toContainText('Newest Arrivals');
  });

  await test.step('Apply filters', async () => {
    await page.locator('li[id^="p_123"] a:has-text("Samsung")').click();
        await page
      .locator('li[id^="p_n_g-1003495121111/44897288031"] a:has-text("8 to 9.9 GB")')
      .click();
    // await page
    //   .locator('li[id^="p_n_g-1003492455111/81332996031"] a:has-text("256 GB")')
    //   .click();

    await page
      .locator(
        'li[id^="p_n_is_cod_eligible/4931671031"] a:has-text("Eligible for Pay On Delivery")'
      )
      .click();
  });

  await test.step('Add first product to cart', async () => {
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
  });

  await test.step('Extract product details and save to JSON', async () =>{

  const productCards = page.locator(
    'div[data-component-type="s-search-result"]'
  );

  const count = await productCards.count();
  console.log(`Total products found: ${count}`);

  const allProducts: any[] = [];

  for (let i = 0; i < count; i++) {
    const card = productCards.nth(i);

    // ✅ Device Name
    const deviceName = await card
      .locator('h2.a-size-medium span')
      .innerText()
      .catch(() => null);

    // ✅ Product URL
    const relativeUrl = await card
      .locator('h2.a-size-medium')
      .locator('xpath=ancestor::a')
      .getAttribute('href')
      .catch(() => null);

    const productUrl = relativeUrl
      ? `https://www.amazon.in${relativeUrl}`
      : null;

    // ✅ Price
    const price = await card
      .locator('span.a-price-whole')
      .first()
      .innerText()
      .catch(() => null);

    // ✅ Rating
    const rating = await card
      .locator('i.a-icon-star-mini span.a-icon-alt')
      .first()
      .innerText()
      .catch(() => null);

    // ✅ Rating Count
    const ratingCount = await card
      .locator('a[href*="#customerReviews"] span')
      .first()
      .innerText()
      .catch(() => null);

    // ✅ Bought in past month
    const boughtText = await card
      .locator('span.a-size-base.a-color-secondary')
      .first()
      .innerText()
      .catch(() => null);

    // ✅ Delivery info
    const deliveryInfo = await card
      .locator('.udm-primary-delivery-message')
      .innerText()
      .catch(() => null);

    // ✅ Push only valid products (skip empty/sponsored blocks)
    if (deviceName && price) {
      allProducts.push({
        deviceName: deviceName.trim(),
        price: `₹${price}`,
        rating,
        ratingCount,
        boughtInPastMonth: boughtText,
        deliveryInfo,
        productUrl
      });
    }
  }

  // ✅ Write all products to JSON file
  fs.writeFileSync(
    'amazon_devices.json',
    JSON.stringify(allProducts, null, 2),
    'utf-8'
  );

  console.log('✅ All device details saved to amazon_devices.json');
});

});
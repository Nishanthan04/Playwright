import { test, expect } from '@playwright/test';

test('GlobalsQA Ebooks and Tools Table Test', async ({ page }) => {
  // 1. Launch the browser and open the URL
  await page.goto('https://www.globalsqa.com/demo-site/frames-and-windows/#iFrame');

  // 2. Click Menu bar and navigate to Free Ebooks page
  await page.getByRole('link', { name: 'Free Ebooks' }).click();

  // 3. Print all the displayed ebooks
  const ebooks = await page.locator('.single_tab_div p a').allInnerTexts();
  console.log('Ebooks List:');
  ebooks.forEach((ebook, index) => {
    console.log(`${index + 1}. ${ebook}`);
  });

  // 4. Click Menu bar and navigate to Home page
  await page.getByRole('link', { name: 'Home' }).click();

  // 5. Print Tools & Training web tables in console
  const rows = page.locator('table tbody tr');
  const rowCount = await rows.count();

  console.log('Tools & Training Table:');
  for (let i = 0; i < rowCount; i++) {
    const rowText = await rows.nth(i).allInnerTexts();
    console.log(rowText.join(' | '));
  }

  // Validation: Ensure table is visible
  await expect(page.locator('table')).toBeVisible();
});

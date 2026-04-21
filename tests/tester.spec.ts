import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/contact');

  await page.getByLabel('First name').fill('Admin');
  await page.getByLabel('Last name').fill('R');

  await page.getByPlaceholder('Your email').fill('admin@example.com');
await expect(page.getByLabel('First name')).toHaveValue('Admin');
});
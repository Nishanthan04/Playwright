import { test, expect } from '@playwright/test';
test('Practice Software Testing', async ({ page }) => {
await page.goto('https://practicesoftwaretesting.com/contact');
await page.getByLabel('First name').fill('Nishanthan');
await page.getByLabel('Last name').fill('ravi');
await page.getByPlaceholder('Your email *').fill('test@example.com');
await page.waitForTimeout(3000);
await expect(page.getByLabel('First name')).toHaveValue('Nishanthan');
await page.pause();

});
 
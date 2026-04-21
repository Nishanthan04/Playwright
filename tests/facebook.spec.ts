import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.facebook.com/login.php/');
  await expect(page).toHaveTitle('Facebook');


   await page.fill('[name="email"]', 'admin@example.com');
   await page.fill('[name="pass"]', 'ad123');
      await page.getByRole('button', { name: 'Log in' }).click();
//   await expect(page.getByText('The login information you entered is incorrect. ')).toBeVisible();





});
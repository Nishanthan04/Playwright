import { test, expect } from '@playwright/test';
test('OrangeHRM website', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page).toHaveTitle('OrangeHRM');
     await page.fill('[name="username"]', 'Admin');
    await page.fill('[name="password"]', 'admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForLoadState('domcontentloaded');
    // await expect(page.getByText('Dashboard')).toBeVisible();
    await expect(page.getByRole('heading', { level: 6, name: 'Dashboard' })).toBeVisible();



});

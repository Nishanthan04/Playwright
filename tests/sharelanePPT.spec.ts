 import { test, expect } from '@playwright/test';
 test('Verify ShareLane Enter Page', async ({ page }) => {
 await page.goto('https://www.sharelane.com');
    // await page.getByText('QATutor.com').click();
    // await expect(page.getByText('QATutor.com')).toBeVisible();
    await page.getByRole('link', { name: 'QATutor.com' }).click();
    await expect(page.getByText('How to Become a Software Tester (QA Engineer)')).toBeVisible();
        await page.goBack();
            await expect(page.getByText('Make sure to have cookies and JavaScript enabled')).toBeVisible();

 });

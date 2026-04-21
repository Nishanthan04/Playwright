import { test ,expect} from '@playwright/test';

test('First playwright test', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://google.com');
  //await expect(page).toHaveTitle('Google');
  await page.fill('#APjFqb', 'Hello from Playwright!');
await expect(page.getByText('Dashboa')).toBeVisible();
await page.pause()
  //await context.close();

});
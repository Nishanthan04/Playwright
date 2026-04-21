import { test ,expect} from '@playwright/test';

test('Quora Search', async ({ page }) => {
    await page.goto('https://www.quora.com/profile/Quora');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.getByText('Sign up with email').click();
    await page.fill('[name="profile-name"]', 'Admin');
    await page.fill('[name="email"]', 'shanar@gmail.com');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.fill('[name="confirmationCode"]', 'Admin');
    await page.getByRole('button', { name: 'Next' }).click();






});
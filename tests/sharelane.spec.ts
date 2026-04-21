import { test, expect } from '@playwright/test';

async function openShareLane(page:any) {
  await page.goto('https://www.sharelane.com');
  await page.getByRole('link', { name: 'ENTER' }).click();
}

async function signUp(page:any) {
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.fill('[name="zip_code"]', '606754');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.fill('[name="first_name"]', 'Nishanthan');
  await page.fill('[name="last_name"]', 'Ravi');
  await page.fill('[name="email"]', 'nishanthan@gmail.com');
  await page.fill('[name="password1"]', 'Nishanthan123');
  await page.fill('[name="password2"]', 'Nishanthan123');
  await page.getByRole('button', { name: 'Register' }).click();

  await expect(page.getByText('Account is created!')).toBeVisible();

  const email = await page.locator('table[border="1"] tr:nth-child(1) td:nth-child(2)').innerText();
  const password = await page.locator('table[border="1"] tr:nth-child(2) td:nth-child(2)').innerText();

  return { email, password };
}

async function login(page:any, email:any, password:any) {
  await page.getByRole('link', { name: 'here' }).click();
  await page.fill('[name="email"]', email);
  await page.fill('[name="password"]', password);
  console.log(email, password);
  await page.getByRole('button', { name: 'Login' }).click();
}

async function searchAndAddBook(page:any) {
  await page.fill('[name="keyword"]', 'Great Expectations');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.locator('a img[src="../images/add_to_cart.gif"]').click();
  await expect(page.getByText('Book was added to the Shopping Cart')).toBeVisible();
}

async function proceedToCheckout(page:any) {
  await page.getByRole('link', { name: 'Shopping Cart' }).click();
  await page.getByRole('button', { name: 'Proceed to Checkout' }).click();
  await expect(page.getByText('Book Info & Total')).toBeVisible();
}

async function generateCreditCard(page:any) {
  await page.locator('a:not(.footer)[href="../test_portal.html"]').click();
  await page.getByRole('link', { name: 'Credit Card Generator' }).click();
  await page.getByRole('button', { name: 'Generate Credit Card' }).click();
  const accountNumber = await page.locator("table[border='1'] tr:nth-child(2) td:nth-child(2)").innerText();
  return accountNumber;
}

async function makePayment(page:any, accountNumber:any) {
  await page.getByRole('link', { name: 'ShareLane homepage' }).click();
  await page.getByRole('link', { name: 'Shopping Cart' }).click();
  await page.getByRole('button', { name: 'Proceed to Checkout' }).click();
  await page.fill('[name="card_number"]', accountNumber);
  await page.getByRole('button', { name: 'Make Payment' }).click();
  await expect(page.getByText('Order id:')).toBeVisible();
}

async function mainTest(page:any) {
  await openShareLane(page);
  const { email, password } = await signUp(page);
  await login(page, email, password);
  await searchAndAddBook(page);
  await proceedToCheckout(page);
  const accountNumber = await generateCreditCard(page);
  await makePayment(page, accountNumber);
}

test('Verify ShareLane Enter Page', async ({ page }) => {
  await mainTest(page);
});

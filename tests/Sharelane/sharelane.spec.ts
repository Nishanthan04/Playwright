// import { test, expect } from '@playwright/test';

// test.describe('ShareLane Application Tests', () => {

//     // ============================
//     // 🔥 SMOKE TESTS
//     // ============================
//     test('@smoke Homepage and basic flow verification', async ({ page }, testInfo) => {

//         await test.step('Open homepage and verify warnings', async () => {
//             await page.goto('https://www.sharelane.com/');
//             await expect(
//                 page.getByText('Never insert your real credit')
//             ).toBeVisible();
//             await page.screenshot({ path: 'Sharelane_Screenshots/Homepage.png' });
//             await test.info().attach('Homepage Screenshot', {
//                 path: 'Sharelane_Screenshots/Homepage.png',
//                 contentType: 'image/png',
//             });
//         });

//         await test.step('Enter application and search book', async () => {
//             await page.getByRole('link', { name: 'ENTER' }).click();
//             await page.fill('[name="keyword"]', 'Great Expectations');
//             await page.getByRole('button', { name: 'Search' }).click();
//         });

//         await test.step('Add book to cart (no checkout)', async () => {
//             await page.locator('a img[src="../images/add_to_cart.gif"]').click();
//             await expect(
//                 page.getByText('Oops, error. You must log in')
//             ).toBeVisible();
//              await page.screenshot({ path: 'Sharelane_Screenshots/addToCart.png' });
//             await test.info().attach('Add to Cart Screenshot', {
//                 path: 'Sharelane_Screenshots/addToCart.png',
//                 contentType: 'image/png',
//             });
//         });

//     });

//     // ============================
//     // 🔁 REGRESSION TESTS
//     // ============================
//     test('@regression Full E2E – registration to order confirmation', async ({ page }, testInfo) => {

//         let email: string;
//         let password: string;
//         let cardNumber: string;

//         await test.step('Register new user', async () => {
//             await page.goto('https://www.sharelane.com/');
//             await page.getByRole('link', { name: 'ENTER' }).click();
//             await page.getByRole('link', { name: 'Sign up' }).click();

//             await page.fill('[name="zip_code"]', '23456');
//             await page.getByRole('button', { name: 'Continue' }).click();

//             await page.fill('[name="first_name"]', 'Nishanthan');
//             await page.fill('[name="last_name"]', 'R');
//             await page.fill('[name="email"]', 'nishanthan@gamil.com');
//             await page.fill('[name="password1"]', 'Hello@123');
//             await page.fill('[name="password2"]', 'Hello@123');

//             await page.getByRole('button', { name: 'Register' }).click();
//             await expect(page.getByText('Account is created!')).toBeVisible();
//              await page.screenshot({ path: 'Sharelane_Screenshots/registration.png' });
//             await test.info().attach('Registration Screenshot', {
//                 path: 'Sharelane_Screenshots/registration.png',
//                 contentType: 'image/png',
//             });
//         });

//         await test.step('Capture credentials and login', async () => {
//             email = await page.locator(
//                 'table[border="1"] tr:nth-child(1) td:nth-child(2)'
//             ).innerText();

//             password = await page.locator(
//                 'table[border="1"] tr:nth-child(2) td:nth-child(2)'
//             ).innerText();
//  await page.screenshot({ path: 'Sharelane_Screenshots/card_details.png' });
//             await test.info().attach('Card Details Screenshot', {
//                 path: 'Sharelane_Screenshots/card_details.png',
//                 contentType: 'image/png',
//             });
//             await page.getByRole('link', { name: 'here' }).click();
//             await page.fill('[name="email"]', email);
//             await page.fill('[name="password"]', password);
//             await page.getByRole('button', { name: 'Login' }).click();
//         });

//         await test.step('Add book and proceed to checkout', async () => {
//             await page.fill('[name="keyword"]', 'Great Expectations');
//             await page.getByRole('button', { name: 'Search' }).click();
//             await page.locator('a img[src="../images/add_to_cart.gif"]').click();
//  await page.screenshot({ path: 'Sharelane_Screenshots/search_results.png' });
//             await test.info().attach('Search Results Screenshot', {
//                 path: 'Sharelane_Screenshots/search_results.png',
//                 contentType: 'image/png',
//             });
//             await page.getByRole('link', { name: 'Shopping Cart' }).click();
//             await page.getByRole('button', { name: 'Proceed to Checkout' }).click();
//             await expect(page.getByText('Book Info & Total')).toBeVisible();
            
//         });

//         await test.step('Generate credit card details', async () => {
//             await page.locator('a:not(.footer)[href="../test_portal.html"]').click();
//             await page.getByRole('link', { name: 'Credit Card Generator' }).click();
//             await page.getByRole('button', { name: 'Generate Credit Card' }).click();

//             cardNumber = await page.locator(
//                 "table[border='1'] tr:nth-child(2) td:nth-child(2)"
//             ).innerText();
//         });

//         await test.step('Make payment and verify order', async () => {
//             await page.getByRole('link', { name: 'ShareLane homepage' }).click();
//             await page.getByRole('link', { name: 'Shopping Cart' }).click();
//             await page.getByRole('button', { name: 'Proceed to Checkout' }).click();

//             await page.fill('[name="card_number"]', cardNumber);
//             await page.getByRole('button', { name: 'Make Payment' }).click();

//             await expect(page.getByText('Order id:')).toBeVisible();
//              await page.screenshot({ path: 'Sharelane_Screenshots/order_confirmation.png' });
//             await test.info().attach('Order Confirmation Screenshot', {
//                 path: 'Sharelane_Screenshots/order_confirmation.png',
//                 contentType: 'image/png',
//             });
//         });

//     });

// });
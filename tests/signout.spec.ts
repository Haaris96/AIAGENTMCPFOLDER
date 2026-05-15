import { test, expect } from '@playwright/test';

test('add iphone to cart and checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

  await page.getByPlaceholder('email@example.com').fill('anshika@gmail.com');
  await page.getByPlaceholder('enter your passsword').fill('Iamking@000');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL('**/dashboard/dash');

  await page.getByPlaceholder('search').last().fill('iphone');
  await page.waitForTimeout(1000);

  const card = page.locator('.card').filter({ hasText: /iphone/i }).first();
  const productName = await card.locator('b').textContent();
  await card.getByRole('button', { name: 'Add To Cart' }).click();

  await page.locator('button[routerlink="/dashboard/cart"]').click();
  await page.waitForURL('**/cart');

  await expect(page.locator('h3').getByText(productName!.trim())).toBeVisible();
  await expect(page.getByRole('button', { name: 'Checkout' })).toBeVisible();
});

test('sign out from dashboard', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

  await page.getByPlaceholder('email@example.com').fill('anshika@gmail.com');
  await page.getByPlaceholder('enter your passsword').fill('Iamking@000');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.waitForURL('**/dashboard/dash');
  await expect(page).toHaveURL(/dashboard\/dash/);

  await page.getByRole('button', { name: 'logout' }).click();

  await expect(page).toHaveURL(/auth\/login/);
});

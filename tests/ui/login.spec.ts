import { test, expect } from '@playwright/test';
import { env } from '../../src/config/env';

test.describe('Customer login', () => {
  test('successfully signs in with valid credentials', async ({ page }) => {
    // Arrange
    await page.goto('/auth/login');

    // Act
    await page.getByTestId('email').fill(env.customer.email);
    await page.getByTestId('password').fill(env.customer.password);
    await page.getByTestId('login-submit').click();

    // Assert — on the page, not on extracted values
    await expect(page).toHaveURL(/\/account/);
    await expect(page.getByTestId('nav-menu')).toBeVisible();
  });

  test("rejects invalid credentials with an error message", async ({page}) => {
    await page.goto('/auth/login')

    await page.getByTestId('email').fill('no-such-user@example.invalid')
    await page.getByTestId('password').fill('an-incorrect-password')
    await page.getByTestId('login-submit').click()

    await expect(page.getByTestId('login-error')).toBeVisible()
    await expect(page).toHaveURL(/\/auth\/login/)

  })

//   test('BROKEN: extract-then-assert', async ({ page }) => {
//   await page.goto('/auth/login');
//   await page.getByTestId('email').fill(env.customer.email);
//   await page.getByTestId('password').fill(env.customer.password);
//   await page.getByTestId('login-submit').click();

//   // Extracted immediately after click — before the SPA has navigated
//   const url = page.url();
//   expect(url).toContain('/account');
// });

});
import { test, expect } from '@playwright/test';
import { env } from '../../src/config/env';

test.describe('Customer login', () => {
  // test('successfully signs in with valid credentials', async ({ page }) => {
  //   // Arrange
  //   await page.goto('/auth/login');

  //   // Act
  //   await page.getByTestId('email').fill(env.customer.email);
  //   await page.getByTestId('password').fill(env.customer.password);
  //   await page.getByTestId('login-submit').click();

  //   // Assert — on the page, not on extracted values
  //   await expect(page).toHaveURL(/\/account/);
  //   await expect(page.getByTestId('nav-menu')).toBeVisible();
  // });

  test('config smoke check: baseURL and testIdAttribute resolve', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('nav-sign-in')).toBeVisible();
});

});
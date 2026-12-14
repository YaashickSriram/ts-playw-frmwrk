import { test, expect } from '@fixtures/index';
import { env } from '@config/env';

test.describe('Customer login', () => {
  test('successfully signs in with valid credentials', async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.signIn(env.customer.email, env.customer.password);

    await expect(page).toHaveURL(/\/account/);
    await expect(loginPage.nav.userMenu).toBeVisible();
  });

  test('rejects invalid credentials with an error message', async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.signIn('no-such-user@example.invalid', 'definitely-wrong-password');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});
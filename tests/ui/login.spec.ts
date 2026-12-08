import {test, expect} from '@playwright/test'
import { LoginPage } from '@pages/LoginPage'
import {env} from '@config/env'

test.describe('Customer Login', () => {
  test('Valid Login Credentials', async ({page}) => {
    const loginpage = new LoginPage(page)

    await loginpage.goto()
    await loginpage.signIn(env.customer.email, env.customer.password)

    await expect(page).toHaveURL(/\/account/)
    await expect(page.getByTestId('nav-menu')).toBeVisible();
  });

  test('rejects invalid credentials with an error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.signIn('no-such-user@example.invalid', 'definitely-wrong-password');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/login/);
  });
})

import { test, expect } from '@playwright/test';

test('config smoke check: baseURL and testIdAttribute resolve', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('nav-sign-in')).toBeVisible();
});

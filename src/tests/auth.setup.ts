// tests/auth.setup.ts
import { test as setup } from '@playwright/test';

setup('authenticate', async ({ page }) => {
  await page.goto('/login');                       
  await page.getByLabel('Email').fill(process.env.APP_USER!);
  await page.getByLabel('Password').fill(process.env.APP_PASS!);
  await page.locator('login-button').click();
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForURL('**/lambdatest.com/**');
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});
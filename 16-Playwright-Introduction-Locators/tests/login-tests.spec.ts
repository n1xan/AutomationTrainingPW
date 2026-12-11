import { test, expect } from '@playwright/test';
import { loginAs } from './helpers/auth';

test('has title', async ({ page }) => {
  await page.goto('/login');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('City Services Portal');
});

test('has login form components', async ({ page }) => {
  await page.goto('/login');

  // Expect a title "to contain" a substring.
  await expect(page.getByTestId('cs-login-email').getByRole("textbox")).toBeVisible();
  await expect(page.getByTestId('cs-login-password').getByRole("textbox")).toBeVisible();
  await expect(page.getByTestId('cs-login-submit')).toBeVisible();
  
  
});

test('user can login with valid credentials for Citizen', async ({ page }) => {
  await page.goto('/login');

  const email = 'john@example.com';
  const password = 'password123';

  await page.getByTestId('cs-login-email').getByRole("textbox").fill(email);
  await page.getByTestId('cs-login-password').getByRole("textbox").fill(password);
  await page.getByTestId('cs-login-submit').click();

  await expect(page).toHaveURL('/dashboard');
});

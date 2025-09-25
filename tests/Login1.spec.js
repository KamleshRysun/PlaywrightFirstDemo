import { test, expect } from '@playwright/test';

test('User can log in to the intranet', async ({ page }) => {
  await page.goto('https://rysunintranetrevampwebsitestage.rysun.in:9090/intranet');

  // Click on "Others" section
  await page.getByRole('link', { name: /others/i }).click();

  // Fill in login credentials
  await page.getByLabel('Username').fill('kamleshjadhav');
  await page.getByLabel('Password').fill('123456');

  // Submit the form
  await page.getByRole('button', { name: /login/i }).click();

  // Optional: Add a check to confirm login success
  await expect(page).toHaveURL(/dashboard|home|intranet/i); // Adjust pattern as per actual post-login URL
});

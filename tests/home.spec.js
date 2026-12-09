import { test, expect } from '@playwright/test';

test('home page loads with correct title', async ({ page }) => {
  // 1. Go to the home page. Remember: only the part AFTER the base URL
  await page.goto("/");

  // 2. Check the page title
  await expect(page).toHaveTitle("CURA Healthcare Service");
});
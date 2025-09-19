// Deliberately flaky; candidate should stabilize.
import { test, expect } from '@playwright/test'

test('intentionally failing expectation', async ({ page }) => {
  await page.goto('http://localhost:5173/')
  // Wrong expectation on purpose to trigger a failure and generate trace on retry
 // await expect(page).toHaveURL(/\/not-the-dashboard$/)

const usernameInput = page.getByPlaceholder('demo');
 await usernameInput.fill('demo');

 const userPassInput = page.getByPlaceholder('pass123');
 await userPassInput.fill('pass123');

 await page.getByRole('button', { name: 'Login' }).click();
 await page.locator('a[href="/dashboard"]').click();
 await expect(page).toHaveURL(/\/dashboard$/)
  
})

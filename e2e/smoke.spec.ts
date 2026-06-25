import { test, expect } from '@playwright/test';

test.describe('DocGen smoke', () => {
  test('landing page renders hero and primary CTA', async ({ page }) => {
    await page.goto('/');
    // The app mounts into #root.
    await expect(page.locator('#root')).not.toBeEmpty();
    // Primary call-to-action links to the creator flow.
    const cta = page.getByRole('link', { name: /create your document/i }).first();
    await expect(cta).toBeVisible();
  });

  test('the creator route is auth-gated and redirects signed-out users to sign in', async ({ page }) => {
    await page.goto('/create');
    // A signed-out visitor is redirected to the auth page.
    await page.waitForURL(/\/auth/);
    await expect(page.getByRole('heading', { name: /welcome/i })).toBeVisible();
    await expect(page.getByRole('tab', { name: /sign in/i })).toBeVisible();
    await expect(page.getByPlaceholder(/enter your email/i).first()).toBeVisible();
  });

  test('unknown routes render the 404 page', async ({ page }) => {
    await page.goto('/this-route-does-not-exist');
    await expect(page.getByRole('heading', { name: '404' })).toBeVisible();
    await expect(page.getByRole('link', { name: /return to home/i })).toBeVisible();
  });
});

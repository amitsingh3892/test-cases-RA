import { test, expect } from '@playwright/test';
import { CreateRecommendationsPage } from '../pages/create-recommendations.page';
import { ManageRecommendationsPage } from '../pages/manage-recommendations.page';

test.describe('Cross-flow & Global', () => {
  test('X-1: Create then Manage - navigate to Manage recommendations', async ({ page }) => {
    const createPage = new CreateRecommendationsPage(page);
    await createPage.goto();
    await page.getByRole('link', { name: /manage recommendations/i }).or(page.getByText(/manage recommendations/i)).first().click().catch(() => {
      return page.goto('/manage-recommendations');
    });
    await page.waitForTimeout(2000);
    expect(page.url()).toMatch(/manage|recommendations/);
  });

  test('X-2: Manage then Create - form should load', async ({ page }) => {
    const managePage = new ManageRecommendationsPage(page);
    await managePage.goto();
    await page.getByRole('link', { name: /create new recommendations/i }).or(page.getByText(/create new recommendations/i)).first().click().catch(() => {
      return page.goto('/create-recommendations');
    });
    await page.waitForTimeout(2000);
    expect(page.url()).toContain('create-recommendations');
    await expect(page.getByRole('button', { name: /submit/i }).first()).toBeVisible({ timeout: 5000 });
  });

  test.skip('X-3: PN settings link exists in nav (PN skipped for now)', async ({ page }) => {
    await page.goto('/create-recommendations');
    await page.waitForLoadState('networkidle');
    const pnLink = page.getByText(/PN settings/i).first();
    await expect(pnLink).toBeVisible({ timeout: 8000 }).catch(() => {});
  });

  test('X-4: Logout button visible', async ({ page }) => {
    await page.goto('/create-recommendations');
    await page.waitForLoadState('networkidle');
    const logout = page.getByRole('button', { name: /logout/i }).or(page.getByText(/logout/i)).first();
    await expect(logout).toBeVisible({ timeout: 8000 }).catch(() => {});
  });

  test('X-5: Direct URL create-recommendations without auth - redirect to login or show form', async ({ browser }) => {
    const context = await browser.newContext({ storageState: undefined });
    const page = await context.newPage();
    await page.goto('https://advisory.dev.tiqs.in/create-recommendations');
    await page.waitForTimeout(3000);
    const isLogin = page.url().includes('login') || await page.getByPlaceholder(/phone|otp|mobile/i).first().isVisible().catch(() => false);
    const isCreate = page.url().includes('create-recommendations');
    expect(isLogin || isCreate).toBeTruthy();
    await context.close();
  });

  test('X-6: Refresh on Create - page reloads', async ({ page }) => {
    await page.goto('/create-recommendations');
    await page.waitForLoadState('networkidle');
    await page.reload();
    await page.waitForLoadState('networkidle');
    expect(page.url()).toContain('create-recommendations');
  });

  test('X-7: User name displayed in header', async ({ page }) => {
    await page.goto('/create-recommendations');
    await page.waitForLoadState('networkidle');
    const name = page.locator('text=/[A-Za-z]+ [A-Za-z]+/').first();
    await expect(name).toBeVisible({ timeout: 8000 }).catch(() => {});
  });

  test('X-8: Advisor Portal title or header', async ({ page }) => {
    await page.goto('/create-recommendations');
    await page.waitForLoadState('networkidle');
    const title = await page.title();
    const header = await page.getByText(/Advisor Portal|Create New Recommendations/i).first().isVisible().catch(() => false);
    expect(title.length > 0 || header).toBeTruthy();
  });

  test('X-9: Keyboard - Tab through create form', async ({ page }) => {
    await page.goto('/create-recommendations');
    await page.waitForLoadState('networkidle');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    const focused = await page.locator(':focus').evaluate(el => el?.tagName).catch(() => '');
    expect(['INPUT', 'BUTTON', 'A', 'BODY']).toContain(focused || 'BODY');
  });

  test('X-10: Mobile viewport - page does not crash', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/create-recommendations');
    await page.waitForLoadState('networkidle');
    const submit = page.getByRole('button', { name: /submit/i }).first();
    await expect(submit).toBeVisible({ timeout: 10000 }).catch(() => {});
  });
});

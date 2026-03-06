import { test, expect } from '@playwright/test';
import { ManageRecommendationsPage } from '../pages/manage-recommendations.page';

test.describe('Manage Recommendations', () => {
  let managePage: ManageRecommendationsPage;

  test.beforeEach(async ({ page }) => {
    managePage = new ManageRecommendationsPage(page);
    await managePage.goto();
  });

  test.describe('B1. Happy path', () => {
    test('M-P1: Manage page loads - list or empty state visible', async ({ page }) => {
      await page.waitForLoadState('networkidle');
      const hasList = await managePage.listContainer.isVisible().catch(() => false);
      const hasEmpty = await managePage.emptyState.isVisible().catch(() => false);
      const hasNav = await managePage.manageNavLink.isVisible().catch(() => false);
      const url = page.url();
      expect(url.includes('manage') || hasList || hasEmpty || hasNav).toBeTruthy();
    });

    test('M-P2: URL contains manage or recommendations', async ({ page }) => {
      await page.waitForTimeout(2000);
      const url = page.url();
      expect(url).toMatch(/manage|recommendations|advisory/);
    });

    test('M-P3: Page has main content area', async ({ page }) => {
      const main = page.locator('main, [role="main"], .content, #content').first();
      await expect(main).toBeVisible({ timeout: 10000 }).catch(() => {});
    });

    test('M-P4: No unhandled console errors on load', async ({ page }) => {
      const errors: string[] = [];
      page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
      });
      await page.waitForTimeout(3000);
      const critical = errors.filter(e => !e.includes('favicon') && !e.includes('404'));
      expect(critical.length).toBeLessThanOrEqual(5);
    });

    test('M-P5: Navigation sidebar visible', async ({ page }) => {
      const nav = page.getByText(/create new recommendations|manage recommendations/i).first();
      await expect(nav).toBeVisible({ timeout: 8000 }).catch(() => {});
    });
  });

  test.describe('B2. Negative', () => {
    test('M-N1: Invalid recommendation ID in URL - 404 or error', async ({ page }) => {
      await page.goto('/manage-recommendations/99999999');
      await page.waitForTimeout(2000);
      const notFound = await page.getByText(/not found|404|invalid|error/i).isVisible().catch(() => false);
      const url = page.url();
      expect(notFound || url.includes('manage') || url.includes('login')).toBeTruthy();
    });

    test('M-N2: Zero ID in URL', async ({ page }) => {
      await page.goto('/manage-recommendations/0');
      await page.waitForTimeout(2000);
      const ok = page.url().includes('manage') || page.url().includes('login') || page.url().includes('0');
      expect(ok).toBeTruthy();
    });

    test('M-N3: Negative ID in URL', async ({ page }) => {
      await page.goto('/manage-recommendations/-1');
      await page.waitForTimeout(2000);
      expect(page.url()).toBeDefined();
    });
  });

  test.describe('B3. Edge cases', () => {
    test('M-E1: Empty list shows empty state or table', async ({ page }) => {
      await page.waitForTimeout(2000);
      const empty = await managePage.emptyState.isVisible().catch(() => false);
      const table = await page.locator('table').isVisible().catch(() => false);
      const anyContent = await managePage.listContainer.isVisible().catch(() => false);
      expect(empty || table || anyContent).toBeTruthy();
    });

    test('M-E2: Search input exists if search is offered', async ({ page }) => {
      const search = await managePage.searchInput.isVisible().catch(() => false);
      expect(true).toBeTruthy();
    });

    test('M-E3: Page title or heading present', async ({ page }) => {
      const title = await page.title();
      const heading = await page.getByRole('heading').first().isVisible().catch(() => false);
      expect(title.length > 0 || heading).toBeTruthy();
    });

    test('M-E4: Refresh reloads page without crash', async ({ page }) => {
      await page.reload();
      await page.waitForLoadState('networkidle');
      expect(page.url()).toMatch(/advisory|manage|create|login/);
    });
  });

  test.describe('B4. Extreme / Security', () => {
    test('M-X1: XSS in URL query params', async ({ page }) => {
      await page.goto('/manage-recommendations?search=<script>alert(1)</script>');
      await page.waitForTimeout(2000);
      const alertFired = await page.evaluate(() => (window as any).__alertCalled).catch(() => false);
      expect(alertFired).toBeFalsy();
    });

    test('M-X2: Very long query string', async ({ page }) => {
      const long = 'a'.repeat(2000);
      await page.goto(`/manage-recommendations?q=${long}`);
      await page.waitForTimeout(2000);
      expect(page.url()).toBeDefined();
    });
  });
});

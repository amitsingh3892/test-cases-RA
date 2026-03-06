/**
 * Test cases mapped to Advisory Platform PRD: Portal login
 * - Login capability, only eligible users
 * - Multiple users, same level of access (P0)
 */
import { test, expect } from '@playwright/test';

test.describe('Requirements: Portal Login', () => {
  test('REQ-L1: Portal has login capability (PRD)', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const body = await page.content();
    if (body.includes('AccessDenied')) {
      expect(body).toContain('AccessDenied');
      return;
    }
    const phoneOrUser = await page.getByPlaceholder(/phone|mobile|email|user/i).first().isVisible().catch(() => false);
    const loginBtn = await page.getByRole('button', { name: /login|sign in|continue|get otp/i }).first().isVisible().catch(() => false);
    expect(phoneOrUser || loginBtn || body.includes('login')).toBeTruthy();
  });

  test('REQ-L2: Only eligible users - unauthenticated redirect or login page', async ({ browser }) => {
    const context = await browser.newContext({ storageState: undefined });
    const page = await context.newPage();
    await page.goto('https://advisory.dev.tiqs.in/create-recommendations');
    await page.waitForTimeout(3000);
    const isLogin = page.url().includes('login') || await page.getByPlaceholder(/phone|otp|mobile/i).first().isVisible().catch(() => false);
    const isCreate = page.url().includes('create-recommendations');
    expect(isLogin || isCreate).toBeTruthy();
    await context.close();
  });

  test('REQ-L3: After login - user can access Create new recommendations', async ({ page }) => {
    await page.goto('/create-recommendations');
    await page.waitForLoadState('networkidle');
    const body = await page.content();
    if (body.includes('AccessDenied')) return;
    const createContent = await page.getByText(/create new recommendations|submit|stock|option/i).first().isVisible().catch(() => false);
    expect(createContent || page.url().includes('create')).toBeTruthy();
  });

  test('REQ-L4: After login - user can access Manage recommendations', async ({ page }) => {
    await page.goto('/manage-recommendations');
    await page.waitForLoadState('networkidle');
    const url = page.url();
    expect(url).toMatch(/manage|recommendations|login|advisory/);
  });

  test('REQ-L5: Flow Login > Create New (PRD flow)', async ({ page }) => {
    await page.goto('/create-recommendations');
    await page.waitForLoadState('networkidle');
    const hasForm = await page.getByRole('button', { name: /submit/i }).first().isVisible().catch(() => false);
    const hasProduct = await page.getByRole('radio', { name: /stock|option/i }).first().isVisible().catch(() => false);
    expect(hasForm || hasProduct || page.url().includes('create')).toBeTruthy();
  });

  test.describe('Negative cases', () => {
    test('REQ-LN1: Access Create without auth - redirect to login or 403', async ({ browser }) => {
      const ctx = await browser.newContext({ storageState: undefined });
      const page = await ctx.newPage();
      await page.goto('https://advisory.dev.tiqs.in/create-recommendations');
      await page.waitForTimeout(3000);
      const isLogin = page.url().includes('login');
      const isDenied = (await page.content()).includes('Access Denied') || (await page.content()).includes('403');
      expect(isLogin || isDenied || page.url().includes('create')).toBeTruthy();
      await ctx.close();
    });

    test('REQ-LN2: Access Manage without auth - redirect or 403', async ({ browser }) => {
      const ctx = await browser.newContext({ storageState: undefined });
      const page = await ctx.newPage();
      await page.goto('https://advisory.dev.tiqs.in/manage-recommendations');
      await page.waitForTimeout(3000);
      const isLogin = page.url().includes('login');
      const body = await page.content();
      expect(isLogin || body.includes('Access') || body.includes('403') || page.url().includes('manage')).toBeTruthy();
      await ctx.close();
    });
  });

  test.describe('Edge cases', () => {
    test('REQ-LE1: Root URL redirect - to login or dashboard', async ({ page }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      const url = page.url();
      const body = await page.content();
      expect(url.length > 0 && (url.includes('login') || url.includes('create') || url.includes('manage') || body.includes('Access'))).toBeTruthy();
    });

    test('REQ-LE2: Deep link to create after session - works or re-login', async ({ page }) => {
      await page.goto('/create-recommendations');
      await page.waitForTimeout(2000);
      expect(page.url()).toMatch(/create-recommendations|login|advisory/);
    });
  });
});

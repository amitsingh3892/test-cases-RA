import { test as setup } from '@playwright/test';

const AUTH_FILE = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  const body = await page.content();
  if (body.includes('AccessDenied') || body.includes('Access Denied') || body.includes('<Code>')) {
    throw new Error('Access Denied: advisory.dev.tiqs.in returned Access Denied. Check VPN/network or use a reachable baseURL.');
  }

  const phoneInput = page.getByPlaceholder(/phone|mobile|number|enter/i)
    .or(page.getByRole('textbox').first())
    .or(page.locator('input[type="tel"]'))
    .or(page.locator('input[name*="phone"], input[name*="mobile"]'))
    .first();
  await phoneInput.waitFor({ state: 'visible', timeout: 15000 });
  await phoneInput.fill('9999999991');

  const continueOrSubmit = page.getByRole('button', { name: /continue|get otp|submit|login|send/i }).first();
  await continueOrSubmit.click().catch(() => page.getByText(/continue|get otp|submit/i).first().click());

  await page.waitForTimeout(2000);

  const otpInput = page.getByPlaceholder(/otp|code|enter otp/i).first();
  await otpInput.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
  await otpInput.fill('9991');

  const verifyBtn = page.getByRole('button', { name: /verify|submit|login/i }).first();
  await verifyBtn.click().catch(() => page.getByText(/verify|submit/i).first().click());

  await page.waitForURL(/create-recommendations|manage|dashboard|advisory/i, { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(2000);

  await page.context().storageState({ path: AUTH_FILE });
});

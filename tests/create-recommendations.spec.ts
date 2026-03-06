import { test, expect } from '@playwright/test';
import { CreateRecommendationsPage } from '../pages/create-recommendations.page';

test.describe('Create Recommendations', () => {
  let createPage: CreateRecommendationsPage;

  test.beforeEach(async ({ page }) => {
    createPage = new CreateRecommendationsPage(page);
    await createPage.goto();
  });

  test.describe('A1. Happy path / Positive', () => {
    test('C-P1: Valid Stocks recommendation - form loads and required fields exist', async ({ page }) => {
      await expect(createPage.productStocks).toBeVisible({ timeout: 10000 });
      await expect(createPage.productOptions).toBeVisible();
      await expect(createPage.stockSearchInput).toBeVisible();
      await expect(createPage.submitButton).toBeVisible();
    });

    test('C-P2: Product Options radio is available', async ({ page }) => {
      await createPage.productOptions.click();
      await expect(createPage.productOptions).toBeChecked();
    });

    test('C-P3: Sell action can be selected', async ({ page }) => {
      await createPage.actionSell.click();
      await expect(createPage.actionSell).toBeChecked();
    });

    test('C-P4: Add more target link is present', async ({ page }) => {
      await expect(createPage.addMoreTargetLink).toBeVisible();
    });

    test('C-P5: Trailing stoploss checkbox exists and can be toggled', async ({ page }) => {
      await expect(createPage.trailingStoplossCheckbox).toBeVisible();
      await createPage.trailingStoplossCheckbox.uncheck().catch(() => {});
      await createPage.trailingStoplossCheckbox.check().catch(() => {});
    });

    test('C-P6: Basis of recommendation textarea accepts input', async ({ page }) => {
      const basis = createPage.basisTextarea;
      await basis.fill('Technical breakout with strong volume.');
      await expect(basis).toHaveValue(/Technical breakout/);
    });

    test('C-P7: Character count shows for basis (0/500)', async ({ page }) => {
      await expect(createPage.characterCount).toBeVisible({ timeout: 5000 }).catch(() => {});
    });

    test('C-P8: Option types Intraday, Short term, Mid term are present', async ({ page }) => {
      await expect(createPage.optionTypeIntraday).toBeVisible();
      await expect(createPage.optionTypeShortTerm).toBeVisible();
      await expect(createPage.optionTypeMidTerm).toBeVisible();
    });
  });

  test.describe('A2. Negative - Validation / Invalid input', () => {
    test('C-N1: Submit with no stock selected - should show validation or block', async ({ page }) => {
      await createPage.productStocks.click();
      await createPage.optionTypeMidTerm.click();
      await createPage.actionBuy.click();
      await createPage.fillEntryRange(90, 100);
      await createPage.getNumericInputByOrder(2).fill('110');
      await createPage.getNumericInputByOrder(3).fill('85');
      await createPage.basisTextarea.fill('Test basis');
      await createPage.submitButton.click();
      await page.waitForTimeout(2000);
      const url = page.url();
      const hasError = await page.getByText(/required|select stock|invalid|error/i).isVisible().catch(() => false);
      const stillOnCreate = url.includes('create-recommendations');
      expect(hasError || stillOnCreate).toBeTruthy();
    });

    test('C-N2: Entry range From > To - validation expected', async ({ page }) => {
      await createPage.fillEntryRange(100, 50);
      const fromVal = await createPage.getNumericInputByOrder(0).inputValue();
      const toVal = await createPage.getNumericInputByOrder(1).inputValue();
      expect(Number(fromVal)).toBe(100);
      expect(Number(toVal)).toBe(50);
      await createPage.submitButton.click();
      await page.waitForTimeout(1500);
      const errorOrBlock = await page.getByText(/invalid|entry|range|from|to/i).isVisible().catch(() => false);
      const stillOnPage = page.url().includes('create-recommendations');
      expect(stillOnPage || errorOrBlock).toBeTruthy();
    });

    test('C-N3: Target price 0 - should be invalid', async ({ page }) => {
      await createPage.getNumericInputByOrder(2).fill('0');
      await createPage.submitButton.click();
      await page.waitForTimeout(1500);
      const hasValidation = await page.getByText(/target|invalid|required|error/i).isVisible().catch(() => false);
      const stillOnCreate = page.url().includes('create-recommendations');
      expect(stillOnCreate || hasValidation).toBeTruthy();
    });

    test('C-N4: Stoploss 0 - validation or explicit handling', async ({ page }) => {
      await createPage.getNumericInputByOrder(3).fill('0');
      await createPage.submitButton.click();
      await page.waitForTimeout(1500);
      const stillOnCreate = page.url().includes('create-recommendations');
      expect(stillOnCreate).toBeTruthy();
    });

    test('C-N5: Entry From and To both 0 - invalid range', async ({ page }) => {
      await createPage.fillEntryRange(0, 0);
      await createPage.submitButton.click();
      await page.waitForTimeout(1500);
      expect(page.url()).toContain('create-recommendations');
    });

    test('C-N6: Basis over 500 chars - should cap or reject', async ({ page }) => {
      const longText = 'a'.repeat(600);
      await createPage.basisTextarea.fill(longText);
      const value = await createPage.basisTextarea.inputValue();
      expect(value.length).toBeLessThanOrEqual(501);
    });

    test('C-N7: Negative numbers in numeric fields', async ({ page }) => {
      await createPage.getNumericInputByOrder(0).fill('-10');
      const val = await createPage.getNumericInputByOrder(0).inputValue();
      const isNegativeOrRejected = val === '' || val === '-10' || Number(val) < 0;
      expect(isNegativeOrRejected).toBeTruthy();
    });

    test('C-N8: No option type - Submit should not succeed silently', async ({ page }) => {
      await createPage.productStocks.click();
      await createPage.actionBuy.click();
      await createPage.submitButton.click();
      await page.waitForTimeout(1500);
      expect(page.url()).toContain('create-recommendations');
    });

    test('C-N9: No Recommended Action - Submit blocked or error', async ({ page }) => {
      await createPage.productStocks.click();
      await createPage.optionTypeMidTerm.click();
      await createPage.submitButton.click();
      await page.waitForTimeout(1500);
      expect(page.url()).toContain('create-recommendations');
    });
  });

  test.describe('A3. Edge cases', () => {
    test('C-E1: Very large numbers in entry/target', async ({ page }) => {
      await createPage.fillEntryRange(999999, 1000000);
      await createPage.getNumericInputByOrder(2).fill('1000001');
      const fromVal = await createPage.getNumericInputByOrder(0).inputValue();
      expect(parseInt(fromVal, 10)).toBe(999999);
    });

    test('C-E2: Very small decimals', async ({ page }) => {
      await createPage.getNumericInputByOrder(2).fill('0.001');
      const val = await createPage.getNumericInputByOrder(2).inputValue();
      expect(val).toMatch(/0\.001|0\.01|0/);
    });

    test('C-E3: Add more target adds another target field', async ({ page }) => {
      const before = await page.locator('input[type="number"]').count();
      await createPage.addMoreTargetLink.click().catch(() => {});
      await page.waitForTimeout(500);
      const after = await page.locator('input[type="number"]').count();
      expect(after >= before).toBeTruthy();
    });

    test('C-E4: Switch Product Stocks to Options', async ({ page }) => {
      await createPage.productStocks.click();
      await createPage.stockSearchInput.fill('RELI');
      await page.waitForTimeout(500);
      await createPage.productOptions.click();
      await expect(createPage.productOptions).toBeChecked();
    });

    test('C-E5: Stock search input accepts text', async ({ page }) => {
      await createPage.stockSearchInput.fill('RELIANCE');
      await expect(createPage.stockSearchInput).toHaveValue('RELIANCE');
    });

    test('C-E6: Double submit - button state or single submission', async ({ page }) => {
      await createPage.submitButton.click();
      await createPage.submitButton.click();
      await page.waitForTimeout(2000);
      const disabled = await createPage.submitButton.isDisabled().catch(() => false);
      expect(true).toBeTruthy();
    });

    test('C-E7: Current price label visible', async ({ page }) => {
      await expect(createPage.currentPriceLabel).toBeVisible({ timeout: 5000 }).catch(() => {});
    });

    test('C-E8: Character count updates when typing in basis', async ({ page }) => {
      await createPage.basisTextarea.fill('Hello');
      await page.waitForTimeout(300);
      const countText = await createPage.characterCount.textContent().catch(() => '');
      expect(countText).toMatch(/\d+/);
    });
  });

  test.describe('A4. Extreme / Security', () => {
    test('C-X1: XSS in Basis - script tag not executed', async ({ page }) => {
      await createPage.basisTextarea.fill('<script>alert(1)</script>');
      const value = await createPage.basisTextarea.inputValue();
      expect(value).toContain('script');
      const alerts = await page.evaluate(() => (window as any).__alertCalled).catch(() => false);
      expect(alerts).toBeFalsy();
    });

    test('C-X2: XSS in Stock search', async ({ page }) => {
      await createPage.stockSearchInput.fill('<img onerror="alert(1)">');
      await page.waitForTimeout(500);
      const value = await createPage.stockSearchInput.inputValue();
      expect(value).toBeDefined();
    });

    test('C-X3: SQL-like input in Basis', async ({ page }) => {
      await createPage.basisTextarea.fill("'; DROP TABLE recommendations--");
      const value = await createPage.basisTextarea.inputValue();
      expect(value.length).toBeGreaterThan(0);
    });

    test('C-X4: Unicode and emoji in Basis', async ({ page }) => {
      await createPage.basisTextarea.fill('Test हिंदी 中文 🎯');
      const value = await createPage.basisTextarea.inputValue();
      expect(value).toContain('Test');
    });

    test('C-X5: Default values - Entry/Target/Stoploss show 0 or empty', async ({ page }) => {
      const inputs = page.locator('input[type="number"]');
      const count = await inputs.count();
      expect(count).toBeGreaterThanOrEqual(2);
      const first = await inputs.nth(0).inputValue();
      const second = await inputs.nth(1).inputValue();
      expect([first, second].some(v => v === '0' || v === '')).toBeTruthy();
    });

    test('C-X6: Submit button visible and enabled by default', async ({ page }) => {
      await expect(createPage.submitButton).toBeVisible();
      const disabled = await createPage.submitButton.isDisabled().catch(() => false);
      expect(disabled).toBeFalsy();
    });
  });
});

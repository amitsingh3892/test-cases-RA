import { Page } from '@playwright/test';

export class CreateRecommendationsPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/create-recommendations');
    await this.page.waitForLoadState('networkidle');
  }

  get productStocks() {
    return this.page.getByRole('radio', { name: /stocks/i }).first();
  }

  get productOptions() {
    return this.page.getByRole('radio', { name: /options/i }).first();
  }

  get stockSearchInput() {
    return this.page.getByPlaceholder(/search stock|search/i).first();
  }

  get currentPriceLabel() {
    return this.page.getByText(/current price/i).first();
  }

  get optionTypeIntraday() {
    return this.page.getByRole('radio', { name: /intraday/i }).first();
  }

  get optionTypeShortTerm() {
    return this.page.getByRole('radio', { name: /short term/i }).first();
  }

  get optionTypeMidTerm() {
    return this.page.getByRole('radio', { name: /mid term/i }).first();
  }

  get actionBuy() {
    return this.page.getByRole('radio', { name: /^buy$/i }).first();
  }

  get actionSell() {
    return this.page.getByRole('radio', { name: /^sell$/i }).first();
  }

  get entryFrom() {
    return this.page.getByLabel(/from|entry.*from/i).first().or(this.page.locator('input').filter({ has: this.page.getByText('From') }).first());
  }

  get entryTo() {
    return this.page.getByLabel(/to|entry.*to/i).first().or(this.page.locator('input').filter({ has: this.page.getByText('To') }).first());
  }

  entryRangeInputs() {
    return this.page.locator('input[type="number"]').filter({ has: this.page.locator('..') });
  }

  get targetPriceInput() {
    return this.page.getByLabel(/target price/i).first().or(this.page.locator('input').nth(4));
  }

  get stoplossInput() {
    return this.page.getByLabel(/stoploss/i).first().or(this.page.locator('input').nth(5));
  }

  get trailingStoplossCheckbox() {
    return this.page.getByRole('checkbox', { name: /trailing stoploss/i }).first();
  }

  get basisTextarea() {
    return this.page.getByLabel(/basis of recommendation/i).first().or(this.page.getByPlaceholder(/basis|recommendation/i).first());
  }

  get addMoreTargetLink() {
    return this.page.getByRole('link', { name: /add more target/i }).or(this.page.getByText(/add more target/i));
  }

  get submitButton() {
    return this.page.getByRole('button', { name: /submit/i }).first();
  }

  get characterCount() {
    return this.page.getByText(/\d+\/500 characters/i).first();
  }

  async fillEntryRange(from: number, to: number) {
    const inputs = this.page.locator('input[type="number"]');
    await inputs.nth(0).fill(String(from));
    await inputs.nth(1).fill(String(to));
  }

  async getNumericInputByOrder(index: number) {
    return this.page.locator('input[type="number"]').nth(index);
  }
}

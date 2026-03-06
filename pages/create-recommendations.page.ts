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

  /** Current price - non-editable (requirement: show LTP on stock/option selection) */
  get currentPriceInput() {
    return this.page.getByLabel(/current price/i).first().or(this.page.locator('input[readonly]').first());
  }

  /** Options: Index selection (NIFTY default, SENSEX, BANKNIFTY) */
  get optionIndexNifty() {
    return this.page.getByRole('radio', { name: /nifty/i }).or(this.page.getByText(/NIFTY/i).first());
  }
  get optionIndexSensex() {
    return this.page.getByRole('radio', { name: /sensex/i }).or(this.page.getByText(/SENSEX/i).first());
  }
  get optionIndexBankNifty() {
    return this.page.getByRole('radio', { name: /banknifty/i }).or(this.page.getByText(/BANKNIFTY/i).first());
  }
  get optionChainLink() {
    return this.page.getByRole('link', { name: /option chain/i }).or(this.page.getByText(/option chain/i));
  }
  /** Price per lot (Options) */
  get pricePerLotLabel() {
    return this.page.getByText(/price per lot|per lot/i).first();
  }

  /** Confirmation dialog before publish (requirement: confirm box with all input values) */
  get confirmationDialog() {
    return this.page.getByRole('dialog').or(this.page.locator('[role="alertdialog"]')).or(this.page.getByText(/confirm|review|publish/i).first());
  }
  get confirmButton() {
    return this.page.getByRole('button', { name: /confirm|yes|publish/i }).first();
  }
  get cancelDialogButton() {
    return this.page.getByRole('button', { name: /cancel|no/i }).first();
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

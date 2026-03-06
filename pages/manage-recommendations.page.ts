import { Page } from '@playwright/test';

export class ManageRecommendationsPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/manage-recommendations');
    await this.page.waitForLoadState('networkidle');
  }

  get manageNavLink() {
    return this.page.getByRole('link', { name: /manage recommendations/i }).or(this.page.getByText(/manage recommendations/i));
  }

  get listContainer() {
    return this.page.locator('table, [role="table"], .list, [data-testid="recommendations-list"], main').first();
  }

  get emptyState() {
    return this.page.getByText(/no recommendations|empty|no data/i).first();
  }

  get firstRow() {
    return this.page.locator('table tbody tr, [role="row"]').first();
  }

  get paginationNext() {
    return this.page.getByRole('button', { name: /next/i }).or(this.page.locator('a').filter({ hasText: /next/i }));
  }

  get paginationPrev() {
    return this.page.getByRole('button', { name: /previous|prev/i }).or(this.page.locator('a').filter({ hasText: /prev/i }));
  }

  get searchInput() {
    return this.page.getByPlaceholder(/search/i).first();
  }

  get filterDropdown() {
    return this.page.getByRole('combobox').or(this.page.locator('select')).first();
  }

  /** Manage recommendations: Open tab (default) - active recommendations */
  get openTab() {
    return this.page.getByRole('tab', { name: /open/i }).or(this.page.getByText(/open/i).first());
  }
  /** Closed tab - achieved/SL hit/manually exited */
  get closedTab() {
    return this.page.getByRole('tab', { name: /closed/i }).or(this.page.getByText(/closed/i).first());
  }
  /** Instant exit / Exit trade action for open recommendation */
  get instantExitButton() {
    return this.page.getByRole('button', { name: /instant exit|exit trade|close trade/i }).first();
  }
}

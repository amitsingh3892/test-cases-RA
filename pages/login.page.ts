import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
    await this.page.waitForLoadState('networkidle');
  }

  async login(phone: string, otp: string) {
    const phoneInput = this.page.getByPlaceholder(/phone|mobile|number|enter/i).first();
    await phoneInput.waitFor({ state: 'visible', timeout: 15000 }).catch(() => {});
    await phoneInput.fill(phone);
    await this.page.getByRole('button', { name: /continue|get otp|submit|login|send/i }).first().click().catch(() =>
      this.page.getByText(/continue|get otp|submit/i).first().click()
    );
    await this.page.waitForTimeout(2000);
    const otpInput = this.page.getByPlaceholder(/otp|code|enter otp/i).first();
    await otpInput.waitFor({ state: 'visible', timeout: 10000 }).catch(() => {});
    await otpInput.fill(otp);
    await this.page.getByRole('button', { name: /verify|submit|login/i }).first().click().catch(() =>
      this.page.getByText(/verify|submit/i).first().click()
    );
    await this.page.waitForURL(/create-recommendations|manage|dashboard|advisory/i, { timeout: 20000 }).catch(() => {});
  }
}

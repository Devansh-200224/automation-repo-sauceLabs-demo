import type { Locator, Page } from '@playwright/test';

import { normalizeText } from '@support/text';

/** Checkout complete — confirmation after Finish. */
export class CheckoutCompletePage {
  private readonly title: Locator;
  private readonly completeHeader: Locator;
  private readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async waitUntilLoaded(timeout?: number): Promise<void> {
    await this.backHomeButton.waitFor({ state: 'visible', timeout });
  }

  async heading(): Promise<string> {
    return normalizeText(await this.title.textContent());
  }

  async confirmationMessage(): Promise<string> {
    return normalizeText(await this.completeHeader.textContent());
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}

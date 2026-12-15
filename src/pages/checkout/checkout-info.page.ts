import type { Locator, Page } from '@playwright/test';

import { normalizeText } from '@support/text';

/** Checkout step one — customer information form. */
export class CheckoutInfoPage {
  private readonly title: Locator;
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly postalCode: Locator;

  constructor(page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
  }

  async waitUntilLoaded(timeout?: number): Promise<void> {
    await this.firstName.waitFor({ state: 'visible', timeout });
  }

  async heading(): Promise<string> {
    return normalizeText(await this.title.textContent());
  }

  async isFirstNameShown(): Promise<boolean> {
    return this.firstName.isVisible();
  }

  async isLastNameShown(): Promise<boolean> {
    return this.lastName.isVisible();
  }

  async isPostalCodeShown(): Promise<boolean> {
    return this.postalCode.isVisible();
  }
}

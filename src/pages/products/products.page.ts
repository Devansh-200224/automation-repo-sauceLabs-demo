import type { Locator, Page } from '@playwright/test';

import { normalizeText } from '@support/text';

/** The products list shown after a successful sign-in. */
export class ProductsPage {
  private readonly title: Locator;
  private readonly cartLink: Locator;
  private readonly cartBadge: Locator;

  // No `this.page` field: this class only needs the page to build its locators.
  constructor(page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async waitUntilLoaded(timeout?: number): Promise<void> {
    await this.title.waitFor({ state: 'visible', timeout });
  }

  async heading(): Promise<string> {
    return normalizeText(await this.title.textContent());
  }

  async isCartVisible(): Promise<boolean> {
    return this.cartLink.isVisible();
  }

  /** The number on the cart badge, or 0 when no badge is shown. */
  async cartCount(): Promise<number> {
    if (!(await this.cartBadge.isVisible())) return 0;
    return Number(normalizeText(await this.cartBadge.textContent()));
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}

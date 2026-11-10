import type { Locator, Page } from '@playwright/test';

import { normalizeText } from '@support/text';

/** The detail screen of a single product (/inventory-item.html?id=<n>). */
export class ProductDetailPage {
  private readonly name: Locator;
  private readonly description: Locator;
  private readonly price: Locator;
  private readonly backButton: Locator;

  constructor(private readonly page: Page) {
    this.name = page.locator('[data-test="inventory-item-name"]');
    this.description = page.locator('[data-test="inventory-item-desc"]');
    this.price = page.locator('[data-test="inventory-item-price"]');
    this.backButton = page.getByRole('button', { name: 'Back to products' });
  }

  async waitUntilLoaded(timeout?: number): Promise<void> {
    // The list cards share the name data-test, and the URL changes before the view renders,
    // so wait for the detail-only Back button and URL first.
    await this.page.waitForURL(/inventory-item\.html/, { timeout });
    await this.backButton.waitFor({ state: 'visible', timeout });
    await this.name.waitFor({ state: 'visible', timeout });
  }

  async productName(): Promise<string> {
    return normalizeText(await this.name.textContent());
  }

  async productDescription(): Promise<string> {
    return normalizeText(await this.description.textContent());
  }

  async productPrice(): Promise<string> {
    return normalizeText(await this.price.textContent());
  }

  async backToProducts(): Promise<void> {
    await this.backButton.click();
  }
}

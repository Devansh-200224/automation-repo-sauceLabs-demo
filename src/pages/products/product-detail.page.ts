import type { Locator, Page } from '@playwright/test';

import { normalizeText } from '@support/text';

/** A single product's detail screen reached from the products list. */
export class ProductDetailPage {
  private readonly name: Locator;
  private readonly description: Locator;
  private readonly price: Locator;
  private readonly backToProducts: Locator;

  constructor(page: Page) {
    this.name = page.locator('.inventory_details_name');
    this.description = page.locator('.inventory_details_desc');
    this.price = page.locator('.inventory_details_price');
    this.backToProducts = page.locator('[data-test="back-to-products"]');
  }

  async waitUntilLoaded(timeout?: number): Promise<void> {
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

  async backToProductList(): Promise<void> {
    await this.backToProducts.click();
  }
}

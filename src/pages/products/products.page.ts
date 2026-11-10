import type { Locator, Page } from '@playwright/test';

import { normalizeText } from '@support/text';

/** The products list shown after a successful sign-in. */
export class ProductsPage {
  private readonly title: Locator;
  private readonly cartLink: Locator;
  private readonly cartBadge: Locator;
  private readonly productCards: Locator;
  private readonly productNames: Locator;
  private readonly sortDropdown: Locator;

  // No `this.page` field: this class only needs the page to build its locators.
  constructor(page: Page) {
    this.title = page.locator('.title');
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.productCards = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.sortDropdown = page.locator('.product_sort_container');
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

  async productCount(): Promise<number> {
    return this.productCards.count();
  }

  /** Whether card `index` (0-based) shows a name, description, price and an Add to cart button. */
  async cardShowsAllParts(index: number): Promise<boolean> {
    const card = this.productCards.nth(index);
    const parts = [
      card.locator('.inventory_item_name'),
      card.locator('.inventory_item_desc'),
      card.locator('.inventory_item_price'),
      card.locator('button[data-test^="add-to-cart"]'),
    ];
    const shown = await Promise.all(parts.map((part) => part.isVisible()));
    return shown.every(Boolean);
  }

  async selectSortOption(label: string): Promise<void> {
    await this.sortDropdown.selectOption({ label });
  }

  async productNamesInOrder(): Promise<string[]> {
    const names = await this.productNames.allTextContents();
    return names.map((name) => normalizeText(name));
  }
}

import type { Locator, Page } from '@playwright/test';

import { normalizeText, priceToNumber } from '@support/text';

/** The products list shown after a successful sign-in. */
export class ProductsPage {
  private readonly title: Locator;
  private readonly cartLink: Locator;
  private readonly cartBadge: Locator;
  private readonly sortSelect: Locator;
  private readonly inventoryItems: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
    this.inventoryItems = page.locator('.inventory_item');
  }

  private productItem(productName: string): Locator {
    return this.inventoryItems.filter({
      has: this.page.locator('.inventory_item_name', { hasText: productName }),
    });
  }

  async waitUntilLoaded(timeout?: number): Promise<void> {
    await this.title.waitFor({ state: 'visible', timeout });
  }

  /** Opens the products list URL directly (used after logout to prove the session gate). */
  async openDirectly(): Promise<void> {
    await this.page.goto('/inventory.html');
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

  async isCartBadgeShown(): Promise<boolean> {
    return this.cartBadge.isVisible();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async productCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  /** True when every listed product shows a name, description, price and Add to cart. */
  async everyProductShowsNameDescriptionPriceAndAddButton(): Promise<boolean> {
    const count = await this.inventoryItems.count();
    for (let i = 0; i < count; i++) {
      const item = this.inventoryItems.nth(i);
      const name = normalizeText(await item.locator('.inventory_item_name').textContent());
      const description = normalizeText(await item.locator('.inventory_item_desc').textContent());
      const price = normalizeText(await item.locator('.inventory_item_price').textContent());
      const addVisible = await item.getByRole('button', { name: 'Add to cart' }).isVisible();
      if (!name || !description || !price || !addVisible) return false;
    }
    return count > 0;
  }

  async selectSortOption(optionLabel: string): Promise<void> {
    await this.sortSelect.selectOption({ label: optionLabel });
  }

  async firstProductName(): Promise<string> {
    return normalizeText(
      await this.inventoryItems.first().locator('.inventory_item_name').textContent()
    );
  }

  async lastProductName(): Promise<string> {
    return normalizeText(
      await this.inventoryItems.last().locator('.inventory_item_name').textContent()
    );
  }

  /** Product prices from top to bottom as numbers. */
  async productPricesTopToBottom(): Promise<number[]> {
    const texts = await this.inventoryItems.locator('.inventory_item_price').allTextContents();
    return texts.map((text) => priceToNumber(text));
  }

  async addToCart(productName: string): Promise<void> {
    await this.productItem(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeFromCart(productName: string): Promise<void> {
    await this.productItem(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async productButtonLabel(productName: string): Promise<string> {
    return normalizeText(
      await this.productItem(productName).locator('button.btn_inventory').textContent()
    );
  }

  async productCardDetails(
    productName: string
  ): Promise<{ name: string; description: string; price: string }> {
    const item = this.productItem(productName);
    return {
      name: normalizeText(await item.locator('.inventory_item_name').textContent()),
      description: normalizeText(await item.locator('.inventory_item_desc').textContent()),
      price: normalizeText(await item.locator('.inventory_item_price').textContent()),
    };
  }

  async openProduct(productName: string): Promise<void> {
    await this.productItem(productName).locator('.inventory_item_name').click();
  }
}

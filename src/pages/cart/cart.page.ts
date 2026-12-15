import type { Locator, Page } from '@playwright/test';

import { normalizeText } from '@support/text';

/** The cart page reached from the cart icon. */
export class CartPage {
  private readonly title: Locator;
  private readonly cartItems: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.cartItems = page.locator('.cart_item');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  private cartItem(productName: string): Locator {
    return this.cartItems.filter({
      has: this.page.locator('.inventory_item_name', { hasText: productName }),
    });
  }

  async waitUntilLoaded(timeout?: number): Promise<void> {
    await this.checkoutButton.waitFor({ state: 'visible', timeout });
  }

  async heading(): Promise<string> {
    return normalizeText(await this.title.textContent());
  }

  async isProductListed(productName: string): Promise<boolean> {
    return (await this.cartItem(productName).count()) > 0;
  }

  async productQuantity(productName: string): Promise<string> {
    return normalizeText(await this.cartItem(productName).locator('.cart_quantity').textContent());
  }

  async productPrice(productName: string): Promise<string> {
    return normalizeText(
      await this.cartItem(productName).locator('.inventory_item_price').textContent()
    );
  }

  async removeProduct(productName: string): Promise<void> {
    await this.cartItem(productName).getByRole('button', { name: 'Remove' }).click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}

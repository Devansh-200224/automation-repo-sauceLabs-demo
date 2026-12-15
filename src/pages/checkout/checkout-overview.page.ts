import type { Locator, Page } from '@playwright/test';

import { normalizeText } from '@support/text';

/** Checkout step two — order overview before Finish. */
export class CheckoutOverviewPage {
  private readonly title: Locator;
  private readonly cartItems: Locator;
  private readonly paymentInfoLabel: Locator;
  private readonly shippingInfoLabel: Locator;
  private readonly subtotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;
  private readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.cartItems = page.locator('.cart_item');
    this.paymentInfoLabel = page.locator('[data-test="payment-info-label"]');
    this.shippingInfoLabel = page.locator('[data-test="shipping-info-label"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
  }

  private cartItem(productName: string): Locator {
    return this.cartItems.filter({
      has: this.page.locator('.inventory_item_name', { hasText: productName }),
    });
  }

  async waitUntilLoaded(timeout?: number): Promise<void> {
    await this.finishButton.waitFor({ state: 'visible', timeout });
  }

  async heading(): Promise<string> {
    return normalizeText(await this.title.textContent());
  }

  async isProductListed(productName: string): Promise<boolean> {
    return (await this.cartItem(productName).count()) > 0;
  }

  async isPaymentInformationShown(): Promise<boolean> {
    return this.paymentInfoLabel.isVisible();
  }

  async isShippingInformationShown(): Promise<boolean> {
    return this.shippingInfoLabel.isVisible();
  }

  async itemTotal(): Promise<string> {
    return normalizeText(await this.subtotalLabel.textContent());
  }

  async tax(): Promise<string> {
    return normalizeText(await this.taxLabel.textContent());
  }

  async total(): Promise<string> {
    return normalizeText(await this.totalLabel.textContent());
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}

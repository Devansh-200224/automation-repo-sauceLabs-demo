import type { Locator, Page } from '@playwright/test';

import { normalizeText } from '@support/text';

/** Checkout step one — customer information form. */
export class CheckoutInfoPage {
  private readonly title: Locator;
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly postalCode: Locator;
  private readonly continueButton: Locator;
  private readonly cancelButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');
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

  async fillFirstName(value: string): Promise<void> {
    await this.firstName.fill(value);
  }

  async fillLastName(value: string): Promise<void> {
    await this.lastName.fill(value);
  }

  async fillPostalCode(value: string): Promise<void> {
    await this.postalCode.fill(value);
  }

  /** Fills First Name, Last Name and Zip/Postal Code. */
  async enterCustomerInformation(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    await this.fillFirstName(firstName);
    await this.fillLastName(lastName);
    await this.fillPostalCode(postalCode);
  }

  async continueCheckout(): Promise<void> {
    await this.continueButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async errorText(): Promise<string> {
    return normalizeText(await this.errorMessage.textContent());
  }
}

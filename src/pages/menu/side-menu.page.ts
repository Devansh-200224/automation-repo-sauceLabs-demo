import type { Locator, Page } from '@playwright/test';

import { normalizeText } from '@support/text';

/** The burger side menu shared across authenticated screens. */
export class SideMenuPage {
  private readonly openButton: Locator;
  private readonly closeButton: Locator;
  private readonly menuLinks: Locator;
  private readonly allItemsLink: Locator;
  private readonly aboutLink: Locator;
  private readonly logoutLink: Locator;
  private readonly resetAppStateLink: Locator;

  constructor(page: Page) {
    this.openButton = page.locator('#react-burger-menu-btn');
    this.closeButton = page.locator('#react-burger-cross-btn');
    this.menuLinks = page.locator('.bm-item-list a');
    this.allItemsLink = page.locator('#inventory_sidebar_link');
    this.aboutLink = page.locator('#about_sidebar_link');
    this.logoutLink = page.locator('#logout_sidebar_link');
    this.resetAppStateLink = page.locator('#reset_sidebar_link');
  }

  async open(): Promise<void> {
    await this.openButton.click();
    await this.menuLinks.first().waitFor({ state: 'visible' });
  }

  async close(): Promise<void> {
    await this.closeButton.click();
  }

  /** Visible side-menu option labels, top to bottom. */
  async optionLabels(): Promise<string[]> {
    const texts = await this.menuLinks.allTextContents();
    return texts.map((text) => normalizeText(text)).filter(Boolean);
  }

  async isOptionListed(label: string): Promise<boolean> {
    const labels = await this.optionLabels();
    return labels.includes(label);
  }

  async clickAllItems(): Promise<void> {
    await this.allItemsLink.click();
  }

  async clickAbout(): Promise<void> {
    await this.aboutLink.click();
  }

  async resetAppState(): Promise<void> {
    await this.resetAppStateLink.click();
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }
}

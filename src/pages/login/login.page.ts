import type { Locator, Page } from '@playwright/test';

import { credentialsFor, type LoginRole } from '@support/credentials';
import { normalizeText } from '@support/text';

/** The Swag Labs sign-in page. */
export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly errorDismissButton: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.errorDismissButton = page.locator('[data-test="error-button"]');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
    await this.loginButton.waitFor({ state: 'visible' });
  }

  /** Fills the form for a role and submits it. Does not assert the outcome. */
  async signIn(role: LoginRole): Promise<void> {
    const { username, password } = credentialsFor(role);
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async isLoginButtonVisible(): Promise<boolean> {
    return this.loginButton.isVisible();
  }

  async errorText(): Promise<string> {
    return normalizeText(await this.errorMessage.textContent());
  }

  async isErrorShown(): Promise<boolean> {
    return this.errorMessage.isVisible();
  }

  async dismissError(): Promise<void> {
    await this.errorDismissButton.click();
  }

  async isErrorDismissButtonShown(): Promise<boolean> {
    return this.errorDismissButton.isVisible();
  }

  async isLoginFormUsable(): Promise<boolean> {
    return (
      (await this.usernameInput.isEditable()) &&
      (await this.passwordInput.isEditable()) &&
      (await this.loginButton.isEnabled())
    );
  }
}

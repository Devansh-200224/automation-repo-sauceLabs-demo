import type { Page, TestInfo } from '@playwright/test';

/**
 * Screenshot helper. Shots are attached to the Playwright report under the
 * name the caller gives, so a reviewer reads the evidence in the report
 * instead of hunting through a folder. Always use this — never page.screenshot
 * directly in a test or page object.
 */
export class Screenshots {
  constructor(
    private readonly page: Page,
    private readonly testInfo: TestInfo
  ) {}

  async capture(name: string): Promise<void> {
    await this.testInfo.attach(name, {
      body: await this.page.screenshot({ fullPage: false }),
      contentType: 'image/png',
    });
  }
}

import { test as base, expect } from '@playwright/test';

import { testData, type TestData } from '@data/test-data';
import { App } from '@pages/app';
import { Screenshots } from '@support/screenshot';

interface Fixtures {
  /** Every page object, reached as app.login, app.products, … */
  app: App;
  /** Test data for a test case, by Case Ref: data('SD-CHK-06'). */
  data: (caseRef: string) => TestData;
  /** Screenshot helper — shots are attached to the report. */
  shot: Screenshots;
}

/**
 * Specs import { test, expect } FROM THIS FILE, never from '@playwright/test'.
 */
export const test = base.extend<Fixtures>({
  app: async ({ page }, use) => {
    await use(new App(page));
  },
  data: async ({}, use) => {
    await use(testData);
  },
  shot: async ({ page }, use, testInfo) => {
    await use(new Screenshots(page, testInfo));
  },
});

export { expect };

import { expect, test } from '@fixtures/test';

test.describe('SD-PROD — Swag Labs products', () => {
  test.beforeEach(async ({ app }) => {
    await app.open();
  });

  test('SD-PROD-01 Products page lists all six products', async ({ app, data, shot }) => {
    const td = data('SD-PROD-01');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Look at the products list.
    await shot.capture('Products list with six products');

    expect.soft(await app.products.productCount()).toBe(6);
    expect.soft(await app.products.everyProductShowsNameDescriptionPriceAndAddButton()).toBe(true);
  });
});

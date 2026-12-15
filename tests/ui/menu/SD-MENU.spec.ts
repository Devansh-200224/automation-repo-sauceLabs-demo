import { expect, test } from '@fixtures/test';

test.describe('SD-MENU — Swag Labs side menu', () => {
  test.beforeEach(async ({ app }) => {
    await app.open();
  });

  test('SD-MENU-01 Side menu lists all four options', async ({ app, data, shot }) => {
    const td = data('SD-MENU-01');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Click the menu button in the top left corner.
    await app.menu.open();
    await shot.capture('Side menu open');

    // DRIFT: sheet expects the classic four options; live also lists Dynamic Catalog.
    expect.soft(await app.menu.isOptionListed('All Items')).toBe(true);
    expect.soft(await app.menu.isOptionListed('About')).toBe(true);
    expect.soft(await app.menu.isOptionListed('Logout')).toBe(true);
    expect.soft(await app.menu.isOptionListed('Reset App State')).toBe(true);
  });
});

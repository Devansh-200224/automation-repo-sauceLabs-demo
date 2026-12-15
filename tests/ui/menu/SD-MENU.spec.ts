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

  test('SD-MENU-02 Reset App State empties the cart', async ({ app, data, shot }) => {
    const td = data('SD-MENU-02');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Add both products named in the data set to the cart.
    await app.products.addToCart(td.product1!);
    await app.products.addToCart(td.product2!);

    // 3. Open the menu and click Reset App State.
    await app.menu.open();
    await app.menu.resetAppState();

    // 4. Close the menu.
    await app.menu.close();
    await shot.capture('Products after Reset App State');

    // DRIFT: sheet expects the cart badge gone; live keeps the badge after Reset App State.
    expect.soft(await app.products.isCartBadgeShown()).toBe(false);
  });

  test('SD-MENU-03 Logout ends the session and blocks direct page access', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-MENU-03');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Open the menu and click Logout.
    await app.menu.open();
    await app.menu.logout();
    await shot.capture('Login after logout');

    expect.soft(await app.login.isLoginButtonVisible()).toBe(true);

    // 3. Open the products page URL directly in the browser.
    await app.products.openDirectly();
    await shot.capture('Login after direct inventory URL');

    expect.soft(await app.login.isLoginButtonVisible()).toBe(true);
    expect
      .soft(await app.login.errorText())
      .toBe("Epic sadface: You can only access '/inventory.html' when you are logged in.");
  });
});

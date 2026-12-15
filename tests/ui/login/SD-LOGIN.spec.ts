import { expect, test } from '@fixtures/test';

test.describe('SD-LOGIN — Swag Labs sign-in', () => {
  test.beforeEach(async ({ app }) => {
    await app.open();
  });

  test('SD-LOGIN-01 Sign in with a valid standard account', async ({ app, data, shot }) => {
    const td = data('SD-LOGIN-01');

    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();
    await shot.capture('Products page after sign in');

    expect.soft(await app.products.heading()).toBe('Products');
    await expect.soft(app.page).toHaveURL(/\/inventory\.html$/);
    expect.soft(await app.products.isCartVisible()).toBe(true);
  });
});

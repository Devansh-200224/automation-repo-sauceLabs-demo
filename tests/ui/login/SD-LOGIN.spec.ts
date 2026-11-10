import { SLOW_SIGN_IN_TIMEOUT_MS } from '@config/constants';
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

  test('SD-LOGIN-02 Locked out account cannot sign in', async ({ app, data, shot }) => {
    const td = data('SD-LOGIN-02');

    await app.login.signIn(td.loginRole);
    await shot.capture('Locked out error');

    expect
      .soft(await app.login.errorText())
      .toBe('Epic sadface: Sorry, this user has been locked out.');
    expect.soft(await app.login.isLoginButtonVisible()).toBe(true);
  });

  test('SD-LOGIN-03 Sign in with a wrong password is rejected', async ({ app, data, shot }) => {
    const td = data('SD-LOGIN-03');

    await app.login.signIn(td.loginRole);
    await shot.capture('Wrong password error');

    expect
      .soft(await app.login.errorText())
      .toBe('Epic sadface: Username and password do not match any user in this service');
    expect.soft(await app.login.isLoginButtonVisible()).toBe(true);
  });

  test('SD-LOGIN-04 Username is mandatory', async ({ app, data, shot }) => {
    const td = data('SD-LOGIN-04');

    await app.login.signIn(td.loginRole);
    await shot.capture('Username required error');

    expect.soft(await app.login.errorText()).toBe('Epic sadface: Username is required');
  });

  test('SD-LOGIN-05 Password is mandatory', async ({ app, data, shot }) => {
    const td = data('SD-LOGIN-05');

    await app.login.signIn(td.loginRole);
    await shot.capture('Password required error');

    expect.soft(await app.login.errorText()).toBe('Epic sadface: Password is required');
  });

  test('SD-LOGIN-06 Login error message can be dismissed', async ({ app, data, shot }) => {
    const td = data('SD-LOGIN-06');

    await app.login.signIn(td.loginRole);
    expect.soft(await app.login.isErrorShown()).toBe(true);
    await app.login.dismissError();
    await shot.capture('Error message dismissed');

    expect.soft(await app.login.isErrorShown()).toBe(false);
    expect.soft(await app.login.isErrorDismissButtonShown()).toBe(false);
    expect.soft(await app.login.isLoginFormUsable()).toBe(true);
  });

  test('SD-LOGIN-07 Slow performing account can still sign in', async ({ app, data, shot }) => {
    const td = data('SD-LOGIN-07');

    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded(SLOW_SIGN_IN_TIMEOUT_MS);
    await shot.capture('Products page after slow sign in');

    expect.soft(await app.products.heading()).toBe('Products');
  });
});

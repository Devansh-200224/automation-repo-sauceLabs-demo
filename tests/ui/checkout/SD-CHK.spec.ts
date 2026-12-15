import { expect, test } from '@fixtures/test';

test.describe('SD-CHK — Swag Labs checkout', () => {
  test.beforeEach(async ({ app }) => {
    await app.open();
  });

  test('SD-CHK-01 Submit valid customer information', async ({ app, data, shot }) => {
    const td = data('SD-CHK-01');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Add both products named in the data set to the cart.
    await app.products.addToCart(td.product1!);
    await app.products.addToCart(td.product2!);

    // 3. Open the cart and click Checkout.
    await app.products.openCart();
    await app.cart.waitUntilLoaded();
    await app.cart.checkout();
    await app.checkoutInfo.waitUntilLoaded();

    // 4. Enter the first name, last name and postal code from the data set.
    await app.checkoutInfo.enterCustomerInformation(td.firstName!, td.lastName!, td.postalCode!);
    await shot.capture('Checkout Your Information filled');

    // 5. Click Continue.
    await app.checkoutInfo.continueCheckout();
    await app.checkoutOverview.waitUntilLoaded();
    await shot.capture('Checkout Overview');

    expect.soft(await app.checkoutOverview.heading()).toBe('Checkout: Overview');
  });
});

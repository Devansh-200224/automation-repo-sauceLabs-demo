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

  test('SD-CHK-02 First name is mandatory on the customer information form', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-CHK-02');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Add the product named in the data set to the cart.
    await app.products.addToCart(td.product1!);

    // 3. Open the cart and click Checkout.
    await app.products.openCart();
    await app.cart.waitUntilLoaded();
    await app.cart.checkout();
    await app.checkoutInfo.waitUntilLoaded();

    // 4. Leave First Name empty and enter the last name and postal code from the data set.
    await app.checkoutInfo.fillLastName(td.lastName!);
    await app.checkoutInfo.fillPostalCode(td.postalCode!);

    // 5. Click Continue.
    await app.checkoutInfo.continueCheckout();
    await shot.capture('Checkout info first name required');

    expect.soft(await app.checkoutInfo.errorText()).toBe('Error: First Name is required');
    expect.soft(await app.checkoutInfo.heading()).toBe('Checkout: Your Information');
  });

  test('SD-CHK-03 Last name is mandatory on the customer information form', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-CHK-03');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Add the product named in the data set to the cart.
    await app.products.addToCart(td.product1!);

    // 3. Open the cart and click Checkout.
    await app.products.openCart();
    await app.cart.waitUntilLoaded();
    await app.cart.checkout();
    await app.checkoutInfo.waitUntilLoaded();

    // 4. Enter the first name and postal code from the data set and leave Last Name empty.
    await app.checkoutInfo.fillFirstName(td.firstName!);
    await app.checkoutInfo.fillPostalCode(td.postalCode!);

    // 5. Click Continue.
    await app.checkoutInfo.continueCheckout();
    await shot.capture('Checkout info last name required');

    expect.soft(await app.checkoutInfo.errorText()).toBe('Error: Last Name is required');
  });

  test('SD-CHK-04 Postal code is mandatory on the customer information form', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-CHK-04');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Add the product named in the data set to the cart.
    await app.products.addToCart(td.product1!);

    // 3. Open the cart and click Checkout.
    await app.products.openCart();
    await app.cart.waitUntilLoaded();
    await app.cart.checkout();
    await app.checkoutInfo.waitUntilLoaded();

    // 4. Enter the first name and last name from the data set and leave Zip/Postal Code empty.
    await app.checkoutInfo.fillFirstName(td.firstName!);
    await app.checkoutInfo.fillLastName(td.lastName!);

    // 5. Click Continue.
    await app.checkoutInfo.continueCheckout();
    await shot.capture('Checkout info postal code required');

    expect.soft(await app.checkoutInfo.errorText()).toBe('Error: Postal Code is required');
  });

  test('SD-CHK-05 Cancel on the customer information form returns to the cart', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-CHK-05');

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

    // 4. Click Cancel.
    await app.checkoutInfo.cancel();
    await app.cart.waitUntilLoaded();
    await shot.capture('Your Cart after Cancel');

    expect.soft(await app.cart.heading()).toBe('Your Cart');
    expect.soft(await app.cart.isProductListed(td.product1!)).toBe(true);
    expect.soft(await app.cart.isProductListed(td.product2!)).toBe(true);
  });

  test('SD-CHK-06 Order overview shows the payment, shipping and price summary', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-CHK-06');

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

    // 4. Enter the first name, last name and postal code from the data set and click Continue.
    await app.checkoutInfo.enterCustomerInformation(td.firstName!, td.lastName!, td.postalCode!);
    await app.checkoutInfo.continueCheckout();
    await app.checkoutOverview.waitUntilLoaded();

    // 5. Read the payment information, shipping information and price summary.
    await shot.capture('Checkout Overview summary');

    expect.soft(await app.checkoutOverview.isProductListed(td.product1!)).toBe(true);
    expect.soft(await app.checkoutOverview.isProductListed(td.product2!)).toBe(true);
    expect.soft(await app.checkoutOverview.isPaymentInformationShown()).toBe(true);
    expect.soft(await app.checkoutOverview.isShippingInformationShown()).toBe(true);
    expect.soft(await app.checkoutOverview.itemTotal()).toBe(`Item total: $${td.itemTotal}`);
    expect.soft(await app.checkoutOverview.tax()).toBe(`Tax: $${td.taxAmount}`);
    expect.soft(await app.checkoutOverview.total()).toBe(`Total: $${td.orderTotal}`);
  });

  test('SD-CHK-07 Finish the order and return to the products page', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-CHK-07');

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

    // 4. Enter the first name, last name and postal code from the data set and click Continue.
    await app.checkoutInfo.enterCustomerInformation(td.firstName!, td.lastName!, td.postalCode!);
    await app.checkoutInfo.continueCheckout();
    await app.checkoutOverview.waitUntilLoaded();

    // 5. Click Finish.
    await app.checkoutOverview.finish();
    await app.checkoutComplete.waitUntilLoaded();
    await shot.capture('Checkout Complete');

    expect.soft(await app.checkoutComplete.confirmationMessage()).toBe('Thank you for your order!');

    // 6. Click Back Home.
    await app.checkoutComplete.backHome();
    await app.products.waitUntilLoaded();
    await shot.capture('Products after Back Home');

    expect.soft(await app.products.heading()).toBe('Products');
    expect.soft(await app.products.isCartBadgeShown()).toBe(false);
  });
});

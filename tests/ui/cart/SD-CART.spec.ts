import { expect, test } from '@fixtures/test';

test.describe('SD-CART — Swag Labs cart', () => {
  test.beforeEach(async ({ app }) => {
    await app.open();
  });

  test('SD-CART-01 Cart lists the products that were added', async ({ app, data, shot }) => {
    const td = data('SD-CART-01');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    const product1Price = (await app.products.productCardDetails(td.product1!)).price;
    const product2Price = (await app.products.productCardDetails(td.product2!)).price;

    // 2. Add both products named in the data set to the cart.
    await app.products.addToCart(td.product1!);
    await app.products.addToCart(td.product2!);

    // 3. Click the cart icon.
    await app.products.openCart();
    await app.cart.waitUntilLoaded();
    await shot.capture('Your Cart with two products');

    expect.soft(await app.cart.heading()).toBe('Your Cart');
    expect.soft(await app.cart.isProductListed(td.product1!)).toBe(true);
    expect.soft(await app.cart.isProductListed(td.product2!)).toBe(true);
    expect.soft(await app.cart.productQuantity(td.product1!)).toBe('1');
    expect.soft(await app.cart.productQuantity(td.product2!)).toBe('1');
    expect.soft(await app.cart.productPrice(td.product1!)).toBe(product1Price);
    expect.soft(await app.cart.productPrice(td.product2!)).toBe(product2Price);
  });

  test('SD-CART-02 Remove one product from the cart page', async ({ app, data, shot }) => {
    const td = data('SD-CART-02');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Add both products named in the data set to the cart.
    await app.products.addToCart(td.product1!);
    await app.products.addToCart(td.product2!);

    // 3. Click the cart icon.
    await app.products.openCart();
    await app.cart.waitUntilLoaded();

    // 4. Click Remove on the first product.
    await app.cart.removeProduct(td.product1!);
    await shot.capture('Cart after removing first product');

    expect.soft(await app.cart.isProductListed(td.product1!)).toBe(false);
    expect.soft(await app.cart.isProductListed(td.product2!)).toBe(true);
    expect.soft(await app.products.cartCount()).toBe(1);
  });

  test('SD-CART-03 Continue Shopping returns to the products page', async ({ app, data, shot }) => {
    const td = data('SD-CART-03');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Add the product named in the data set to the cart.
    await app.products.addToCart(td.product1!);

    // 3. Click the cart icon.
    await app.products.openCart();
    await app.cart.waitUntilLoaded();

    // 4. Click Continue Shopping.
    await app.cart.continueShopping();
    await app.products.waitUntilLoaded();
    await shot.capture('Products page after Continue Shopping');

    expect.soft(await app.products.heading()).toBe('Products');
    expect.soft(await app.products.cartCount()).toBe(1);
  });

  test('SD-CART-04 Cart contents survive navigation to a product detail page', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-CART-04');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Add the product named in the data set to the cart.
    await app.products.addToCart(td.product1!);

    // 3. Open any product detail page.
    await app.products.openProduct(td.product1!);
    await app.productDetail.waitUntilLoaded();

    // 4. Click Back to products.
    await app.productDetail.backToProductList();
    await app.products.waitUntilLoaded();
    await shot.capture('Products page after detail navigation');

    expect.soft(await app.products.cartCount()).toBe(1);
  });

  test('SD-CART-05 Checkout from the cart opens the customer information form', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-CART-05');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Add the product named in the data set to the cart.
    await app.products.addToCart(td.product1!);

    // 3. Click the cart icon.
    await app.products.openCart();
    await app.cart.waitUntilLoaded();

    // 4. Click Checkout.
    await app.cart.checkout();
    await app.checkoutInfo.waitUntilLoaded();
    await shot.capture('Checkout Your Information form');

    expect.soft(await app.checkoutInfo.heading()).toBe('Checkout: Your Information');
    expect.soft(await app.checkoutInfo.isFirstNameShown()).toBe(true);
    expect.soft(await app.checkoutInfo.isLastNameShown()).toBe(true);
    expect.soft(await app.checkoutInfo.isPostalCodeShown()).toBe(true);
  });
});

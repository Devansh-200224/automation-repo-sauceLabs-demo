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

  test('SD-PROD-02 Sort the products by name A to Z', async ({ app, data, shot }) => {
    const td = data('SD-PROD-02');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Select the sort option from the data set in the sort dropdown.
    await app.products.selectSortOption(td.sortOption!);

    // 3. Read the first and the last product name in the list.
    await shot.capture('Products sorted Name A to Z');

    expect.soft(await app.products.firstProductName()).toBe(td.firstListedProduct!);
    expect.soft(await app.products.lastProductName()).toBe(td.lastListedProduct!);
  });

  test('SD-PROD-03 Sort the products by name Z to A', async ({ app, data, shot }) => {
    const td = data('SD-PROD-03');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Select the sort option from the data set in the sort dropdown.
    await app.products.selectSortOption(td.sortOption!);

    // 3. Read the first and the last product name in the list.
    await shot.capture('Products sorted Name Z to A');

    expect.soft(await app.products.firstProductName()).toBe(td.firstListedProduct!);
    expect.soft(await app.products.lastProductName()).toBe(td.lastListedProduct!);
  });

  test('SD-PROD-04 Sort the products by price low to high', async ({ app, data, shot }) => {
    const td = data('SD-PROD-04');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Select the sort option from the data set in the sort dropdown.
    await app.products.selectSortOption(td.sortOption!);

    // 3. Read the product prices from top to bottom.
    await shot.capture('Products sorted Price low to high');

    const prices = await app.products.productPricesTopToBottom();
    for (let i = 1; i < prices.length; i++) {
      expect.soft(prices[i]!).toBeGreaterThanOrEqual(prices[i - 1]!);
    }
    expect.soft(await app.products.firstProductName()).toBe(td.firstListedProduct!);
    expect.soft(await app.products.lastProductName()).toBe(td.lastListedProduct!);
  });

  test('SD-PROD-05 Sort the products by price high to low', async ({ app, data, shot }) => {
    const td = data('SD-PROD-05');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Select the sort option from the data set in the sort dropdown.
    await app.products.selectSortOption(td.sortOption!);

    // 3. Read the product prices from top to bottom.
    await shot.capture('Products sorted Price high to low');

    const prices = await app.products.productPricesTopToBottom();
    for (let i = 1; i < prices.length; i++) {
      expect.soft(prices[i]!).toBeLessThanOrEqual(prices[i - 1]!);
    }
    expect.soft(await app.products.firstProductName()).toBe(td.firstListedProduct!);
    expect.soft(await app.products.lastProductName()).toBe(td.lastListedProduct!);
  });

  test('SD-PROD-06 Add a product to the cart from the products list', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-PROD-06');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Click Add to cart on the product named in the data set.
    await app.products.addToCart(td.product1!);
    await shot.capture('Product added to cart from list');

    expect.soft(await app.products.productButtonLabel(td.product1!)).toBe('Remove');
    expect.soft(await app.products.cartCount()).toBe(1);
  });

  test('SD-PROD-07 Remove a product from the cart on the products page', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-PROD-07');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    // 2. Click Add to cart on the product named in the data set.
    await app.products.addToCart(td.product1!);

    // 3. Click Remove on the same product.
    await app.products.removeFromCart(td.product1!);
    await shot.capture('Product removed from cart on products page');

    expect.soft(await app.products.productButtonLabel(td.product1!)).toBe('Add to cart');
    expect.soft(await app.products.isCartBadgeShown()).toBe(false);
  });

  test('SD-PROD-08 Open a product detail page and return to the list', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-PROD-08');

    // 1. Sign in with the account from the data set.
    await app.login.signIn(td.loginRole);
    await app.products.waitUntilLoaded();

    const listed = await app.products.productCardDetails(td.product1!);

    // 2. Click the name of the product given in the data set.
    await app.products.openProduct(td.product1!);
    await app.productDetail.waitUntilLoaded();

    // 3. Read the product name, description and price on the detail page.
    const detailName = await app.productDetail.productName();
    const detailDescription = await app.productDetail.productDescription();
    const detailPrice = await app.productDetail.productPrice();
    await shot.capture('Product detail page');

    // 4. Click Back to products.
    await app.productDetail.backToProductList();
    await app.products.waitUntilLoaded();
    await shot.capture('Products page after Back to products');

    expect.soft(detailName).toBe(listed.name);
    expect.soft(detailDescription).toBe(listed.description);
    expect.soft(detailPrice).toBe(listed.price);
    expect.soft(await app.products.heading()).toBe('Products');
  });
});

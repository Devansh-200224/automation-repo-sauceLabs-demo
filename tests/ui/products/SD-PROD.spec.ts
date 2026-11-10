import { requiredValue } from '@data/test-data';
import { expect, test } from '@fixtures/test';

test.describe('SD-PROD — Swag Labs products', () => {
  test.beforeEach(async ({ app, data }) => {
    await app.open();
    await app.login.signIn(data('SD-PROD-01').loginRole);
    await app.products.waitUntilLoaded();
  });

  test('SD-PROD-01 Products page lists all six products', async ({ app, shot }) => {
    await shot.capture('Products list');

    const count = await app.products.productCount();
    expect.soft(count).toBe(6);
    for (let index = 0; index < count; index++) {
      expect
        .soft(await app.products.cardShowsAllParts(index), `product card ${index + 1} parts`)
        .toBe(true);
    }
  });

  test('SD-PROD-02 Sort the products by name A to Z', async ({ app, data, shot }) => {
    const td = data('SD-PROD-02');

    await app.products.selectSortOption(requiredValue(td, 'sortOption'));
    await shot.capture('Products sorted A to Z');

    const names = await app.products.productNamesInOrder();
    expect.soft(names[0]).toBe(requiredValue(td, 'firstListedProduct'));
    expect.soft(names[names.length - 1]).toBe(requiredValue(td, 'lastListedProduct'));
  });

  test('SD-PROD-03 Sort the products by name Z to A', async ({ app, data, shot }) => {
    const td = data('SD-PROD-03');

    await app.products.selectSortOption(requiredValue(td, 'sortOption'));
    await shot.capture('Products sorted Z to A');

    const names = await app.products.productNamesInOrder();
    expect.soft(names[0]).toBe(requiredValue(td, 'firstListedProduct'));
    expect.soft(names[names.length - 1]).toBe(requiredValue(td, 'lastListedProduct'));
  });

  test('SD-PROD-04 Sort the products by price low to high', async ({ app, data, shot }) => {
    const td = data('SD-PROD-04');

    await app.products.selectSortOption(requiredValue(td, 'sortOption'));
    await shot.capture('Products sorted by price low to high');

    const prices = await app.products.productPricesInOrder();
    // Two products share a price, so the order is non-decreasing rather than strictly increasing.
    expect.soft(prices).toEqual([...prices].sort((a, b) => a - b));
    const names = await app.products.productNamesInOrder();
    expect.soft(names[0]).toBe(requiredValue(td, 'firstListedProduct'));
    expect.soft(names[names.length - 1]).toBe(requiredValue(td, 'lastListedProduct'));
  });

  test('SD-PROD-05 Sort the products by price high to low', async ({ app, data, shot }) => {
    const td = data('SD-PROD-05');

    await app.products.selectSortOption(requiredValue(td, 'sortOption'));
    await shot.capture('Products sorted by price high to low');

    const prices = await app.products.productPricesInOrder();
    // Two products share a price, so the order is non-increasing rather than strictly decreasing.
    expect.soft(prices).toEqual([...prices].sort((a, b) => b - a));
    const names = await app.products.productNamesInOrder();
    expect.soft(names[0]).toBe(requiredValue(td, 'firstListedProduct'));
    expect.soft(names[names.length - 1]).toBe(requiredValue(td, 'lastListedProduct'));
  });

  test('SD-PROD-06 Add a product to the cart from the products list', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-PROD-06');
    const product = requiredValue(td, 'product1');

    await app.products.addToCart(product);
    await shot.capture('Product added to cart');

    expect.soft(await app.products.isRemoveShown(product)).toBe(true);
    expect.soft(await app.products.cartCount()).toBe(1);
  });

  test('SD-PROD-07 Remove a product from the cart on the products page', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-PROD-07');
    const product = requiredValue(td, 'product1');

    await app.products.addToCart(product);
    await app.products.removeFromCart(product);
    await shot.capture('Product removed from cart');

    expect.soft(await app.products.isAddToCartShown(product)).toBe(true);
    expect.soft(await app.products.cartCount()).toBe(0);
  });

  test('SD-PROD-08 Open a product detail page and return to the list', async ({
    app,
    data,
    shot,
  }) => {
    const td = data('SD-PROD-08');
    const product = requiredValue(td, 'product1');
    const listDescription = await app.products.productDescription(product);
    const listPrice = await app.products.productPrice(product);

    await app.products.openProduct(product);
    await app.productDetail.waitUntilLoaded();
    await shot.capture('Product detail');

    expect.soft(await app.productDetail.productName()).toBe(product);
    expect.soft(await app.productDetail.productDescription()).toBe(listDescription);
    expect.soft(await app.productDetail.productPrice()).toBe(listPrice);

    await app.productDetail.backToProducts();
    await app.products.waitUntilLoaded();
    await shot.capture('Products list after Back to products');

    expect.soft(await app.products.heading()).toBe('Products');
  });
});

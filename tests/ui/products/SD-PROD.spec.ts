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
});

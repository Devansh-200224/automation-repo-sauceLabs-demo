import type { Page } from '@playwright/test';

import { CartPage } from './cart/cart.page';
import { CheckoutCompletePage } from './checkout/checkout-complete.page';
import { CheckoutInfoPage } from './checkout/checkout-info.page';
import { CheckoutOverviewPage } from './checkout/checkout-overview.page';
import { LoginPage } from './login/login.page';
import { SideMenuPage } from './menu/side-menu.page';
import { ProductDetailPage } from './products/product-detail.page';
import { ProductsPage } from './products/products.page';

/**
 * The aggregator every test reaches pages through (`app.login`, `app.products`).
 *
 * REGISTRATION RITUAL — a new page object is dead code until both steps are
 * done: add a `readonly` field here and construct it below, and re-export the
 * class from `src/pages/index.ts`.
 */
export class App {
  readonly login: LoginPage;
  readonly products: ProductsPage;
  readonly productDetail: ProductDetailPage;
  readonly cart: CartPage;
  readonly checkoutInfo: CheckoutInfoPage;
  readonly checkoutOverview: CheckoutOverviewPage;
  readonly checkoutComplete: CheckoutCompletePage;
  readonly menu: SideMenuPage;

  constructor(readonly page: Page) {
    this.login = new LoginPage(page);
    this.products = new ProductsPage(page);
    this.productDetail = new ProductDetailPage(page);
    this.cart = new CartPage(page);
    this.checkoutInfo = new CheckoutInfoPage(page);
    this.checkoutOverview = new CheckoutOverviewPage(page);
    this.checkoutComplete = new CheckoutCompletePage(page);
    this.menu = new SideMenuPage(page);
  }

  /** Opens the application at its base URL on the sign-in page. */
  async open(): Promise<void> {
    await this.login.open();
  }
}

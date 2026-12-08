import type { Page, Locator } from '@playwright/test';

export class NavBar {
  private readonly root: Locator;

  readonly signInLink: Locator;
  readonly categoriesMenu: Locator;
  readonly cartLink: Locator;
  readonly cartQuantity: Locator;
  readonly userMenu: Locator;

  constructor(private readonly page: Page) {
    this.root = page.getByRole('navigation');

    this.signInLink = this.root.getByTestId('nav-sign-in');
    this.categoriesMenu = this.root.getByTestId('nav-categories');
    this.cartLink = this.root.getByTestId('nav-cart');
    this.cartQuantity = this.root.getByTestId('cart-quantity');
    this.userMenu = this.root.getByTestId('nav-menu');
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async signOut(): Promise<void> {
    await this.userMenu.click();
    await this.root.getByTestId('nav-sign-out').click();
  }
}
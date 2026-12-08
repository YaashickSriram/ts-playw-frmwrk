import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  protected readonly path = '/';

  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.productCards = page.getByTestId('product-card');
    this.productNames = page.getByTestId('product-name');
    this.sortDropdown = page.getByTestId('sort');
  }

  /** Opens a product's detail page by its visible name. */
  async openProduct(name: string): Promise<void> {
    await this.productCards.filter({ hasText: name }).click();
  }
}
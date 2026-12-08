import type { Page } from '@playwright/test';
import { NavBar } from './components/Navbar';

export abstract class BasePage {
  readonly nav: NavBar;

  constructor(protected readonly page: Page) {
    this.nav = new NavBar(page);
  }

  protected abstract readonly path: string;

  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }
}
import { test as base } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { HomePage } from '@pages/HomePage';

/**
 * Page objects provided to tests via dependency injection.
 * Each is instantiated lazily — only the ones a test declares are created.
 */
export type PageFixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
  consoleGuard : void;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  consoleGuard : [

    async ({ page }, use) => {
      const errors: string[] = [];

      const ignored = [/401/, /Unauthorized/];

      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
        const text = msg.text();

        if (ignored.some((pattern) => pattern.test(text))) return;
        errors.push(text);
      });

      await use();

      if (errors.length > 0) {
        throw new Error(`Console errors detected:\n${errors.join('\n')}`);
      }
    },
    { auto: true },
   
  ],
})
  






import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly title: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
  }

  async verifyIsOnProductsPage() {
    await this.title.waitFor();
    await expect(this.title).toHaveText('Products');
  }
}

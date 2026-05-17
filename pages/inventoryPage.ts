import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly firstProductAddToCart: Locator;
    readonly cartIcon: Locator;

    constructor(page: Page) {
        this.page = page;

        this.firstProductAddToCart = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async addFirstProductToCart() {
        await this.firstProductAddToCart.click();
    }

    async goToCart() {
        await this.cartIcon.click();
    }

    async verifyInventoryPageLoaded() {
        await expect(this.page).toHaveURL(/inventory/);
    }

    async verifyProductAdded() {
    const cartBadge = this.page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');
}
}
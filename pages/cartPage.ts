import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly cartItem: Locator;
    readonly removeButton: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.cartItem = page.locator('.cart_item');
        this.removeButton = page.locator('[data-test*="remove"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async verifyCartPageLoaded() {
        await expect(this.page).toHaveURL(/cart/);
    }

    async verifyItemInCart() {
        await expect(this.cartItem).toHaveCount(1);
    }

    async removeItemFromCart() {
        await this.removeButton.click();
    }

    async goToCheckout() {
        await this.checkoutButton.click();
    }

    async proceedToCheckout() {
    await this.checkoutButton.click();
}
}
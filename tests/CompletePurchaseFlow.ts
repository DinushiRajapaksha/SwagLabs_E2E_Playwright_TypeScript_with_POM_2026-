import { test } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';

test('TC04 - Complete purchase flow', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Step 1: Login
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();

    // Step 2: Add product
    await inventoryPage.addFirstProductToCart();
    await inventoryPage.goToCart();

    // Step 3: Cart
    await cartPage.verifyCartPageLoaded();
    await cartPage.verifyItemInCart();
    await cartPage.proceedToCheckout();

    // Step 4: Checkout details
    await checkoutPage.fillCheckoutDetails('John', 'Doe', '12345');
    await checkoutPage.continueCheckout();

    // Step 5: Finish order
    await checkoutPage.finishCheckout();
    await checkoutPage.verifyOrderSuccess();
});
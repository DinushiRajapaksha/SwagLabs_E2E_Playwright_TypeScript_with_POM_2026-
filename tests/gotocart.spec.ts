import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';

test('TC03 - Add product and verify in cart', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // Step 1: Login
    await loginPage.navigateToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.verifyLoginSuccess();

    // Step 2: Add product
    await inventoryPage.addFirstProductToCart();
    await inventoryPage.verifyProductAdded();

    // Step 3: Go to cart
    await inventoryPage.goToCart();

    // Step 4: Cart validations
    await cartPage.verifyCartPageLoaded();
    await cartPage.verifyItemInCart();
});
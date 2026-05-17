import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('TC06 - Invalid login shows error then valid login succeeds', async ({ page }) => {

    const loginPage = new LoginPage(page);

    // Step 1: Open login page
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageVisible();

    // Step 2: Invalid login
    await loginPage.login('wrong_user', 'wrong_pass');

    // Step 3: Verify error message
    const errorMessage = page.locator('[data-test="error"]');
    await errorMessage.waitFor({ state: 'visible' });

    // Step 4: Try valid login
    await loginPage.login('standard_user', 'secret_sauce');

    // Step 5: Verify success
    await loginPage.verifyLoginSuccess();
});
import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('SauceDemo Login Tests', () => {

    test('TC01 - Valid login should navigate to inventory page', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();
        await loginPage.verifyLoginPageVisible();

        await loginPage.login('standard_user', 'secret_sauce');

        await loginPage.verifyLoginSuccess();
    });

});
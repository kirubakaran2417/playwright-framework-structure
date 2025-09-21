const { test } = require('../../fixtures/testfixtures');
const { expect } = require('@playwright/test');

test.describe('Login Tests @smoke', () => {
    test('Valid User Login', async ({ loginPage, loginAsserts }) => {
        await loginPage.goto();
        await loginPage.login(users.validuser.username, users.validuser.password);
        await loginAsserts.expectLoginSuccess();
    });

    test('Invalid User Login', async ({ loginPage, loginAsserts }) => {
        await loginPage.goto();
        await loginPage.login(users.invaliduser.username, users.invaliduser.password);
        await loginAsserts.expectLoginFailure();
    });
});

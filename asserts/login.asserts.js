//this is for resusable assertion helpers

exports.LoginAsserts = class LoginAsserts {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.errorMessage = page.locator('.error-message');
        this.dashboardHeader = page.locator('h1.title');
    }

    async assertLoginErrorMessage(expectedMessage) {
        await expect(this.errorMessage).toHaveText(expectedMessage);
    }

    async assertDashboardHeader(expectedText) {
        await expect(this.dashboardHeader).toHaveText(expectedText);
    }
};
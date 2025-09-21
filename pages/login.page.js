const {expect } = require('@playwright/test');

exports.LoginPage = class LoginPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    constructor(page) {
        this.page = page;
        this.username = page.locator('#username');
        this.password = page.locator('#password');
        this.loginButton = page.locator('input[type="submit"]');
    }

    async goto() {
        await this.page.goto('/login.php');
        await expect(this.page).toHaveTitle(/MyContactForm - Login/);
    }                                                                                                                                                                                                                                                   
    async login(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();

        await this.page.screenshot({ path: 'login.png' ,fullpage: true});
        await this.username.screenshot({ path: 'username.png' });
    }
}

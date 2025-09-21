const base = require('@playwright/test');
const { LoginPage } = require('../pages/login.page');
const { LoginAsserts } = require('../asserts/login.asserts');
const { login } = require('../actions/login.actions');
const users = require('../testdata/users.json');

exports.test = base.test.extend({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    loginAsserts: async ({ page }, use) => {
        await use(new LoginAsserts(page));
    }
});

//base.test.extend is used to create fixtures
//fixtures are used to share common objects across tests
//for instance if you have a login functionality that is used in multiple tests
//you can create a fixture for login functionality and use it in multiple tests
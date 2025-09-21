//this file can contain a single function for common task
//for instance if you have a login functionality that is used in multiple tests`

const { LoginPage } = require('../pages/login.page');

exports.login = async function(page, username, password) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(username, password);
};
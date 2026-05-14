const {test,expect} = require('@playwright/test');
import {LoginPage} = require('../Page/LoginPage');

test('login flow', async ({page})=>{
    const login = new LoginPage()
//await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
//await page.locator('#Username').fill('Admin');
//await page.locator('#Password').fill('admin123');
//await page.locator('button#submit').click();


});
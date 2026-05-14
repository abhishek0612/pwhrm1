const {test,expect}= require ('@playwright/test');
const {LoginHrm} = require('../pageobjects1/LoginHrm');

test('valid login',async ({page})=>{
const username ="standard_user";
const password ="secret_sauce";

const loginhrm = new LoginHrm(page);
await loginhrm.sdemo();
await loginhrm.validLogin1(username,password1);

/*await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.getByPlaceholder('Username').fill('Admin');
await page.getByPlaceholder('Password').fill('admin123');
await page.getByRole('button', {name : 'Login'}).click();*/

});
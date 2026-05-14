const {test,expect} = require('@playwright/test');

test('Screenshot & Visual comparision',async ({page})=>{
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator("#userEmail").fill('test');
await page.locator("#userEmail").screenshot({path : 'usernameFiled.png'});


});
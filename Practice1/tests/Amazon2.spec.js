const {test,expect} = require ('@playwright/test');

test('your order',async ({page})=>{
 await page.goto('https://www.myntra.com/');
 await page.locator("a[href='/shop/women']").click();
 


});
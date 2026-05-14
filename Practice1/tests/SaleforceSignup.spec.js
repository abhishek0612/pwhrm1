const {test,expect} = require('@playwright/test');

test('Sign up Page',async ({page})=>{
 await page.goto("https://www.salesforce.com/form/signup/elf-v2-login/?d=70130000000Enyk");

 //const headingText = await page.locator("div[class*='headingComponent']").nth(0);
 //console.log(headingText.textContent());

 await page.locator("input[id='UserFirstName-Vkh1']").fill("abhi");
 



});
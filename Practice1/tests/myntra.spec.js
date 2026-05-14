const {test,expect} = require ('@playwright/test');

test('facebbok ',async ({page})=>{
 await page.goto("https://www.facebook.com/login/");
 const login =await  page.locator("//input[@name='email']").fill("pandey");
 
 const input = await page.locator("//input[@name='email']").inputValue();
    console.log(input);
 
    const text= await page.getByText("Log in to Facebook").textContent();
    console.log(text);


});
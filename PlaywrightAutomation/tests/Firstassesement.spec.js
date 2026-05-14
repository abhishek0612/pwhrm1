const {test,expect} = require('@playwright/test');

test('Brand new event', async ({page})=>{
    const userName = "abhi1234@yopmail.com";
    const password ="Abhi@1234";
await page.goto("https://eventhub.rahulshettyacademy.com/login");
await page.getByPlaceholder("you@email.com").fill(userName);
await page.getByLabel('Password').fill(password);
await page.locator("id#login-btn").click();
const text = await page.getByText('Browse Events →');

if(text.isVisible){
  console.log("confirms login success");
};



});
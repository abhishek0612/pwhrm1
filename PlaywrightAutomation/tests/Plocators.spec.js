const {test,expect} = require('@playwright/test'); 

test('getBylabel Locators', async ({page})=>{https://rahulshettyacademy.com/angularpractice/
await page.goto("");


//To check the checkbox "Check me out if you Love IceCreams!" using getByLabel
await page.getByLabel("Check me out if you Love IceCreams!").click();
page.pause();

//Select the gender 
await page.getByLabel("Gender").selectOption("Female");

//Enter password 
await page.getByPlaceholder("Password").fill("test@123");

console.log(await page.getByPlaceholder("Password").inputValue());

await page.getByRole("button",{name: 'Submit'}).click();
const textMessage = await  page.getByText("Success! The Form has been submitted successfully!.").textContent();
await  page.getByText("Success! The Form has been submitted successfully!.").isVisible();
console.log(textMessage);

//Click on shop link 
await page.getByRole("link",{name : "Shop"}).click();
await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();


});
const {test,expect} = require('@playwright/test');

test('Search Product',async ({page})=>{
await page.goto("https://www.amazon.in/")
await page.getByPlaceholder('Search Amazon.in').fill("samsung");

await page.getByRole('button', { name: 'samsung s24 ultra 5g mobile'}).click();

const searchInput = await page.locator('#twotabsearchtextbox').nth(0).inputValue();
console.log(searchInput);

//click on search button 
await page.locator("#nav-search-submit-button").click();


});
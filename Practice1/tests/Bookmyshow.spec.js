const { test,expect } = require("@playwright/test")

test('Ticket book', async ({page})=>{
await page.goto('https://in.bookmyshow.com/explore/home/bhopal');
await page.locator('class#sc-1or3vea-15').click();

await page.getByText("Dhurandhar The Revenge").click();


});
const {test,expect} = require('@playwright/test');

test('Screenshot & Visual comparision',async ({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await expect(page.locator("#displayed-text")).toBeVisible();
await page.locator("#hide-textbox").click();
await page.screenshot({path: 'screenshot.png'});




});
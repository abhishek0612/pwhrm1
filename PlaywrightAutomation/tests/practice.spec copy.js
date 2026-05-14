const {test,expect} =require('@playwright/test');

test('dropdown practice',async ({page})=>{
await page.goto("https://www.leafground.com/select.xhtml");
const dropdown1 = page.locator('select.ui-selectonemenu');
await dropdown1.selectOption("Playwright");
    
});


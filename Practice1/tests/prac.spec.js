const {test} = require('@playwright/test');

test('test case 1',async ({page})=>{
await page.goto("https://tutorialsninja.com/demo/index.php?route=account/register");

});
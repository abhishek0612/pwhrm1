const {test,expect} = require('@playwright/test');

test('Popup validation',async ({page})=>{
 await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

 //launch another website 
 //await page.goto("https://www.facebook.com/login/");
 //go back 
 //await page.goBack();
 //go forward
 //await page.goForward();

 await expect(page.locator("#displayed-text")).toBeVisible();
 await page.locator("#hide-textbox").click();
 await expect(page.locator("#displayed-text")).toBeHidden();
 
 //To hanlde popup 
 page.on('dialog',dialog =>dialog.accept());
 await page.locator("#confirmbtn").click();

 //To hover
 await page.locator('#mousehover').hover();
 const topText= await page.getByText('Top').textContent();
 console.log(topText);

 //To handle frames
 const framePage = page.frameLocator("#courses-iframe");
 await framePage.locator("li a[href*='lifetime-access']:visible").click();
 const frameText = await framePage.locator('.text h2').textContent();
 console.log(frameText);

 //split text to print Happy
 console.log(frameText.split(" ")[2]);





});
const {test,expect}= require('@playwright/test');

test('browser context',async ({browser})=>
{
const context = await browser.newContext();
const page =await context.newPage();
 await page.goto("https://rahulshettyacademy.com/loginpagePractise/");


});


test('Page playwright test',async ({page})=>
{
 const userName =page.locator("input#username");
 const password =page.locator("[type='password']");
 const signinButton=page.locator("[id='signInBtn']");
 const cardTitle =page.locator(".card-title a");
 await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
 const pageTitle =await page.title();
 console.log(pageTitle);
 await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
 await userName.fill("rahulshettyacademy ");
 await password.fill("learning");
 await signinButton.click();
 const errorMessage = await page.locator("[style*='block']");
 console.log(errorMessage.textContent());
 //To compare expect & actual text or 
 await expect(errorMessage).toContainText('Incorrect');

 await userName.fill("rahulshettyacademy");
 await password.fill("Learning@830$3mK2");
 await signinButton.click();
 console.log(await cardTitle.nth(0).textContent());
 //To get all list of products
 const allTitles = await cardTitle.allTextContents();
 console.log(allTitles);

});

test('child window handle',async ({browser})=>{
const context = await browser.newContext();
const page =await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const documentLink =page.locator("[href*='documents-request']");
const [newPage]=await Promise.all(
[
context.waitForEvent('page'),//listen for new page pending,rejected,fullfilled
documentLink.click(),

])
   const text = await newPage.locator(".red").textContent();
   const arrayText = text.split("@")
   const email = arrayText[1].split(" ")[0]
    console.log(email);
    await page.locator("input#username").fill(email);
    await page.pause();
    console.log(await page.locator("input#username").textContent());
    console.log(await page.locator("input#username").inputValue());

}) ;





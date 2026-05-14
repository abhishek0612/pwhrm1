const {test,expect}= require('@playwright/test');
let webContext;

test.beforeAll(async({browser})=>{
const context = await browser.newContext();
const page = await context.newPage();   
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page.locator("#userEmail").fill("abhijames2@yopmail.com");
await page.locator("#userPassword").fill("Test@123");
await page.locator("[name='login']").click();
await page.waitForLoadState('networkidle');
await context.storageState({path : 'state.json'});
await browser.newContext({storageState:'state.json'})
webContext = await browser.newContext({storageState:'state.json'});

})

test.only('web Client App login',async ({})=>
{
const email ="abhijames2@yopmail.com";
const productName= "ZARA COAT 3";
const page= await webContext.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
const products = page.locator(".card-body");
await page.locator(".card-body b").first().waitFor();
const titles = await page.locator(".card-body b").allTextContents();
console.log('Count of products:',titles.length);
//console.log(page.getByText('ZARA COAT 3').textContent());
console.log(titles);
const count=  await  products.count();

for(let i=0;i<count;++i){
if(await products.nth(i).locator("b").textContent()===productName){
 await products.nth(i).locator("text= Add To Cart").click();
 break;
}
}
await page.pause();
await page.locator("[routerlink*='cart']").click();
//wait for another page 
await page.locator("div li").first().waitFor();
const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
expect(bool).toBeTruthy();

await page.locator('text=Checkout').click();
await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:150});
//const dropdown =page.locator(".ta-item");
//await dropdown.waitFor();

await page.locator(".ta-results button").first().waitFor();
const dropdown = page.locator(".ta-results");
const optionsCount = await dropdown.locator("button").count();


//const optionsCount = await dropdown.locator("button").count();
for(let i=0;i<optionsCount;++i){
 const text = await dropdown.locator("button").nth(i).textContent();
if(text.includes(" India")){
await dropdown.locator("button").nth(i).click();
break;

}}
});

test('Test case2',async ()=>{
const email ="abhijames2@yopmail.com";
const productName= "ZARA COAT 3";
const page= await webContext.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
const products = page.locator(".card-body");
await page.locator(".card-body b").first().waitFor();
const titles = await page.locator(".card-body b").allTextContents();
console.log('Count of products:',titles.length);
//console.log(page.getByText('ZARA COAT 3').textContent());
console.log(titles);
const count=  await  products.count();

});
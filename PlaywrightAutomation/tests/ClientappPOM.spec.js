//const {test,expect}= require('@playwright/test');
import{test,expect}  from '@playwright/test'; //this is latest and modern
//const {LoginPage} = require('../pageobjects1/LoginPage');
//const {DashbaordPage} = require('../pageobjects1/DashboardPage');
const {POManager} = require('../pageobjects1/POManager');
import dataset from '../utils/placeorderTestData.json';
import paradata from '../utils/parameterTestData.json';



test.only('web Client App login',async ({page})=>
{
 const poManager = new POManager(page);

const products = page.locator(".card-body");
//const loginPage = new LoginPage(page);
//await loginPage.goTo();
//await loginPage.validLogin(username,password);
const loginPage = poManager.getLoginPage();
await loginPage.goTo();
await loginPage.validLogin(dataset.username,dataset.password);

//const dashboardPage1 = new DashbaordPage(page);
//await dashboardPage1.searchProductAddCart(productName);
//await dashboardPage1.naviagateToCart();
 const dashboardPage1 = poManager.getDashboardPage();
 await dashboardPage1.searchProductAddCart(dataset.productName);
 await dashboardPage1.naviagateToCart();


/*await page.pause();
//await page.locator("[routerlink*='cart']").click();
//wait for another page 
//await page.locator("div li").first().waitFor();
//const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
//expect(bool).toBeTruthy();

//await page.locator('text=Checkout').click();
//await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:150});
//await page.locator(".ta-results button").first().waitFor();
const optionsCount = await dropdown.locator("button").count();*/


//const optionsCount = await dropdown.locator("button").count();
for(let i=0;i<optionsCount;++i){
 const text = await dropdown.locator("button").nth(i).textContent();
if(text.includes(" India")){
await dropdown.locator("button").nth(i).click();
break;

}
};

/*const creditcardNumber= page.locator("[class='input txt text-validated']").first();
await page.creditcardNumber.fill('6789738262826282');*/

expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
await page.locator(".action__submit ").click();

const thankyouMessag = page.locator('.hero-primary');
console.log(await thankyouMessag.textContent());
await expect(thankyouMessag).toHaveText(" Thankyou for the order. ");
const orderId = await page.locator('.em-spacer-1 label').nth(1).textContent();
console.log(orderId);

//Click on order
//correct : await page.locator('button.btn-custom').nth(1).click();
await page.locator("button[routerlink*='myorders']").click();
const orderPage = await page.getByText('Your Orders').textContent();
console.log(orderPage);

//check order id on order page
/*const checkId = await page.getByText('69c28296f86ba51a6522db80');
console.log('oder id on order page',checkId.textContent());

if(checkId.isVisible()){
console.log('Order id is visible on oder page')

}
else{console.log('It is not visible')};

const orderList = await page.locator('tbody th').nth(5).textContent();
 if(orderList=='69c28296f86ba51a6522db80'){
 console.log('order id is presnt in order list');

 }
 else{console.log('order id is not presnt in order list');}*/

await page.locator("tbody").waitFor();
const rows = await page.locator("tbody tr")

for(let i=0;i<await rows.count(); ++i)
    {
const roworderId = await rows.nth(i).locator("th").textContent(); 
if(orderId.includes(roworderId)){
    await rows.nth(i).locator("button").first().click();
}}

//check order summary page 
const ordersummaryTitle = await page.locator('.email-title').first().textContent();
console.log(ordersummaryTitle);

const orderidDetails = await page.locator(".col-text").textContent();
expect(orderId.includes(orderidDetails)).toBeTruthy();




});

//2nd test
test('UI Controls',async({page})=>{




});

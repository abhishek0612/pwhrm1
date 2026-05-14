const {test,expect,request}= require('@playwright/test');
//const { clear } = require('node:console');
//const loginPayload = {userEmail: "abhijames2@yopmail.com", userPassword: "Test@123"};
//const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
const {APIUtils} =require('./utils/APIUtils');
let orderID2;
let token;

test.beforeAll(async()=>{
   const apiContext =  await request.newContext();
   const apiUtils = new APIUtils(apiContext,loginPayload);
   apiUtils.createOrder(orderPayload);
 /*const loginResponse = await  apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
 {
    data :loginPayload
})
expect(loginResponse.ok()).toBeTruthy();
const loginResponseJson = await loginResponse.json();
token = loginResponseJson.token;
console.log(token);

//Print status code
console.log('Status code :',loginResponse.status());

console.log(loginResponse.url());*/

//To get the order summry

/* const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
{
 data : orderPayload,
 headers : {
     'authorization' : token,
     'content-type' :  'application/json'
},

})
const orderResponseJson = await orderResponse.json();
console.log(orderResponseJson)
orderID2 = orderResponseJson.orders[0];*/


});


/*test.beforeEach(() =>{


});*/

test('web Client App login',async ({page})=>
{    
   // const apiUtils = new APIUtils(apiContext,loginPayload);
    //const orderId = createOrder(orderPayload);
    page.addInitScript(value =>{

    window.localStorage.setItem('token',value);
    },token);

//await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
//await page.locator("#userEmail").fill(email);
//await page.locator("#userPassword").fill("Test@123");
//await page.locator("[name='login']").click();
const email ="abhijames2@yopmail.com";
const productName= "ZARA COAT 3";
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
/*const products = page.locator(".card-body");
await page.waitForLoadState('networkidle');
//await page.locator(".card-body b").first().waitFor();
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
//await page.pause();
//await page.locator("[class*='btn-custom']").nth(2).click();
await page.locator("[routerlink*='cart']").click();
await page.waitForTimeout(2000);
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

}
};

const creditcardNumber= page.locator("[class='input txt text-validated']").first();
await page.creditcardNumber.fill('6789738262826282');


expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
await page.locator(".action__submit ").click();

const thankyouMessag = page.locator('.hero-primary');
console.log(await thankyouMessag.textContent());
await expect(thankyouMessag).toHaveText(" Thankyou for the order. ");

const orderId = await page.locator('.em-spacer-1 label').nth(1).textContent();
console.log(orderId);*/
//Click on order
//correct : await page.locator('button.btn-custom').nth(1).click();


/*wait page.locator("button[routerlink*='myorders']").click();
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
await page.pause();
expect(responseorderId.includes(orderidDetails)).toBeTruthy();

});




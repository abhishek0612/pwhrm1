import{test,expect}  from '@playwright/test'; //this is latest and modern

import {POManager} from '../pageobjects1/POManager';
import dataset from '../utils/placeorderTestData.json';
import paradata from '../utils/parameterTestData.json';


 for(const data of paradata)
 {
 
 test(`Invalid login for ${data.username}`, async ({ page }) => 
{
 const poManager = new POManager(page);

const products = page.locator(".card-body");
//const loginPage = new LoginPage(page);
//await loginPage.goTo();
//await loginPage.validLogin(username,password);
const loginPage = poManager.getLoginPage();
await loginPage.goTo();
await loginPage.validLogin(data.username,data.password);
const dashboardPage1 = poManager.getDashboardPage();
 await dashboardPage1.searchProductAddCart(data.productName);
 await dashboardPage1.naviagateToCart();
 for(let i=0;i<optionsCount;++i){
 const text = await dropdown.locator("button").nth(i).textContent();
if(text.includes(" India")){
await dropdown.locator("button").nth(i).click();
break;

}
}})};

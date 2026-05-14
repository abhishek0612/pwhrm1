const {test,expect} = require('@playwright/test');

test('app login',async ({page})=>{
 const email ="abhijames2@yopmail.com";
 const passWord ="Test@123";
 await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
 await page.getByPlaceholder("email@example.com").fill(email);
 await page.getByPlaceholder("enter your passsword").fill(passWord);
 await page.getByRole('button',{name : 'login'}).click();
 await page.waitForLoadState('networkidle');
 await page.locator(".card-body b").first().waitFor();
 await page.locator(".card-body").filter({hasText : "ZARA COAT 3"})
 .getByRole('button',{name :"Add To Cart"}).click();
 
 //print toast message 
 const toastMessage = await page.locator("#toast-container").textContent();
 console.log(toastMessage);

 //click on cart 
 await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();
 await page.locator("div li").first().waitFor();

 //check ZARA COAT 3 is available 
 await expect(page.getByText("ZARA COAT 3")).toBeVisible();

 //click on checkout button
 await page.getByRole('button',{name:"Checkout"}).click();

 //Select country input box 
 await page.getByPlaceholder("Select Country").pressSequentially("Ind");
 await page.getByRole('button',{name:"India"}).nth(1).click();

 //Click on place orrder button 
 //await page.getByRole('button',{name:"Place Order"}).click();
 await page.getByText("Place Order").click();

 //validation message 
 const orderMessage = await page.getByText("Order Placed Successfully").textContent();
 console.log(orderMessage);

 await expect(page.getByText("Thankyou for the order.")).toBeVisible();

 //Download order details csv file 
 await page.getByRole('button',{name:"Click To Download Order Details in CSV"}).click();

 





});
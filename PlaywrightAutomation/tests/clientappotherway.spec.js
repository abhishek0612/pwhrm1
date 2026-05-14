const {test,expect} = require('@playwright/test');

test('app login',async ({page})=>{
 // Test data: login credentials
 const email ="abhijames2@yopmail.com";
 const passWord ="Test@123";

 // Navigate to the application login page
 await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

 // Enter email and password and submit the login form
 await page.getByPlaceholder("email@example.com").fill(email);
 await page.getByPlaceholder("enter your passsword").fill(passWord);
 await page.getByRole('button',{name : 'login'}).click();

 // Wait for the page to finish loading before continuing
 await page.waitForLoadState('networkidle');

 // Wait until product cards appear on the page
 await page.locator(".card-body b").first().waitFor();

 // Find the product ZARA COAT 3 and add it to the cart
 await page.locator(".card-body").filter({hasText : "ZARA COAT 3"})
 .getByRole('button',{name :"Add To Cart"}).click();
 
 // Print the toast message after adding the item
 const toastMessage = await page.locator("#toast-container").textContent();
 console.log(toastMessage);

 // Open the cart page
 await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();
 await page.locator("div li").first().waitFor();

 // Verify the product is present in the cart
 await expect(page.getByText("ZARA COAT 3")).toBeVisible();

 // Proceed to checkout
 await page.getByRole('button',{name:"Checkout"}).click();

 // Select the country for shipping
 await page.getByPlaceholder("Select Country").pressSequentially("Ind");
 await page.getByRole('button',{name:"India"}).nth(1).click();

 // Place the order
 //await page.getByRole('button',{name:"Place Order"}).click();
 await page.getByText("Place Order").click();

 // Capture the order confirmation details
 const orderMessage = await page.getByText("Order Placed Successfully").textContent();
 console.log(orderMessage);

 // Assert the success message is visible
 await expect(page.getByText("Thankyou for the order.")).toBeVisible();

 // Download the order details CSV file
 await page.getByRole('button',{name:"Click To Download Order Details in CSV"}).click();

 





});
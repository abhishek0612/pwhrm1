const {test} = require('@playwright/test');

test('registration flow',async({page})=>{
await page.goto("https://rahulshettyacademy.com/client/#/auth/register");
const firstName= page.locator("input#firstName");
const lastName=page.locator("input#lastName");
const email=page.locator("[id='userEmail']");
const phoneNumber=page.locator("input#userMobile");
const password =page.locator("input#userPassword");
const confirmPassword =page.locator("input#confirmPassword");
const checkBox =page.locator("[class='col-md-6']").nth[1];
const registerButton =page.locator("input#ogin");

await firstName.fill("abhi");
await lastName.fill("james");
await email.fill("abhijames123@yopmail.com");
await phoneNumber.fill("8363836383");
await password.fill("test123");
await confirmPassword.fill("test123");
await checkBox.click();
await registerButton.click();
    


})
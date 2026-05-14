const {test} =require('@playwright/test');

test('login page',async ({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
const userName=page.locator("//input[@name='username']");
const password=page.locator("[placeholder='Password']");
const loginButton =page.locator('.oxd-button.oxd-button--medium.oxd-button--main.orangehrm-login-button');
const pim = page.locator("[href='/web/index.php/pim/viewPimModule']");
await userName.fill("abhi");
await password.fill("test@1223");
await loginButton.click();
console.log(page.locator(`p:has-text("Invalid credentials")`));

await userName.fill("Admin");
await password.fill("admin123");
await loginButton.click();


await pim.click();
await page.pause();

});
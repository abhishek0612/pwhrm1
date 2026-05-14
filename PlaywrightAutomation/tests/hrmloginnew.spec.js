const {test,expect} = require('@playwright/test'); //import librabry/jars

//Veriry login with valid credentials
test('valid login TC01',async ({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.locator('#username').fill('Admin');
await page.locator("password").fill("admin123");
await page.getByRole('button',{name : 'Login'}).click();
});

//Veriry login with invalid credentials
test('invalid login TC02',async ({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.locator('#username').fill('john');
await page.locator("password").fill("test122");
await page.getByRole('button',{name : 'Login'}).click();
});

//Verify error message 
test('ierror message TC03',async ({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.locator('#username').fill('john');
await page.locator("password").fill("test122");
await page.getByRole('button',{name : 'Login'}).click();
});

//veriry login with empty fields
test('empty fields TC04',async ({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.locator('#username').fill('');
await page.locator("password").fill("");
await page.getByRole('button',{name : 'Login'}).click();
});

//veriry login with valid username & invalid password
test('empty fields TC05',async ({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.locator('#username').fill('Admion');
await page.locator("password").fill("test@123");
await page.getByRole('button',{name : 'Login'}).click();
});

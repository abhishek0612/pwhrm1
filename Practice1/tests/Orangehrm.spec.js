const {test,expect} = require('@playwright/test');

test('baisc flow', async ({page})=>{
const userName = page.getByPlaceholder('Username');
const password = page.getByPlaceholder('Password');
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
const pageTitle = await  page.title();
console.log(pageTitle);

await userName.fill('Admin');
await password.fill('admin123');
await page.getByRole('button', {name : 'Login'}).click();

const loginSuccessful = await page.locator("h6[class*='oxd-topbar-header-breadcrumb-module']").textContent();
console.log(loginSuccessful);

//click on PIM
await page.getByText('PIM').click();

//verify add emloyee page
const addEmloyeePage = await page.locator("h6[class*='oxd-text--h6']").textContent(); 
console.log(addEmloyeePage);

//Click on add Employee
await page.getByRole('link',{name :'Add Employee'}).nth(1).click();

//enter first & last name 
await page.getByPlaceholder('First Name').fill("abhi06");
await page.getByPlaceholder('Last Name').fill("henry");
await page.locator("button[type='submit']").click();
const personalPage = page.locator("h6[class*='orangehrm-main-title']").nth(0);
expect(personalPage).toHaveText("Personal Details");
console.log(personalPage);
});
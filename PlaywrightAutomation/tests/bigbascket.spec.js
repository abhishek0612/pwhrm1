import {test,expect} from  '@playwright/test';

test('basic flow', async ({page})=>{
await page.goto('https://www.bigbasket.com/cl/fashion/?nc=nb');
const loginButton = await page.getByRole('button', {name:'Login/ Sign Up'});
console.log(await loginButton.textContent());
loginButton.click();



});

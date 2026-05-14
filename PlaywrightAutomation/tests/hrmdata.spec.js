import {test,expect} from'@playwright/test';
import testData from '../utils/hrmlogin.json';

for (const data of testData) {

test('Login for test ${data.username}', async ({page})=>{
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
const  username = await page.getByPlaceholder('Username');
const password = await page.getByPlaceholder('Password');
const loginButton = await page.getByRole('button', {name : 'Login'});

await username.fill(data.username);
await password.fill(data.password);
await loginButton.click();
  });

}
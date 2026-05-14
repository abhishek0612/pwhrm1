import {test,expect} from  '@playwright/test';

test('basic flow', async ({page})=>{
await page.goto('https://www.amazon.in/');
const searchBox = await page.locator('input#twotabsearchtextbox');
await searchBox.fill('mobile');
await page.screenshot({path : 'D:\\Playwright_AUTOMATION\\R_learing\\PlaywrightAutomation\\utils\\amazonsearhtest.png'});





});

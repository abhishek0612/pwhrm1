import {test,expect} from  '@playwright/test';

test('basic flow', async ({page})=>{
await page.goto('https://www.myntra.com/');
const profile = await page.locator('span.desktop-userTitle').nth(0);
await profile.hover();

await page.locator('a.desktop-linkButton').click();


});

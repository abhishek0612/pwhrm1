import { test, expect } from "@playwright/test";

test('Verify login button is enabled by default', async ({ page }) => {
 await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
 const loginButton = page.getByRole('button', {name:'Login'});

 expect(loginButton).toBeDisabled();

});
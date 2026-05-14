const {test,expect} =require('@playwright/test');

test('Static dropswon',async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName = page.locator("#username");
    const password =page.locator("#password");
    const dropdown =page.locator("select.form-control");
    await dropdown.selectOption("teach");
    const documentLink=page.locator("[href*='https://techsmarthire.com/']");
    

    //check the checkbox of user
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("#terms").click(); 
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    await expect(documentLink).toHaveAttribute("class","blinkingText")



    await page.pause();
});


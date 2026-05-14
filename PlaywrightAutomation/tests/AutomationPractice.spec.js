const { test, expect } = require('@playwright/test');

test('AutomationPractice page end-to-end validation', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

  // verify page heading
  await expect(page.locator('h1')).toHaveText('Practice Page');

  // radio buttons
  const radioButtons = page.locator('input[name="radioButton"]');
  await expect(radioButtons.nth(0)).toBeVisible();
  await radioButtons.nth(0).check();
  await expect(radioButtons.nth(0)).toBeChecked();
  await radioButtons.nth(1).check();
  await expect(radioButtons.nth(1)).toBeChecked();
  await radioButtons.nth(2).check();
  await expect(radioButtons.nth(2)).toBeChecked();

  // dropdown selection
  const dropdown = page.locator('#dropdown-class-example');
  await dropdown.selectOption('option2');
  await expect(dropdown).toHaveValue('option2');

  // checkbox selection
  const checkbox1 = page.locator('#checkBoxOption1');
  const checkbox2 = page.locator('#checkBoxOption2');
  const checkbox3 = page.locator('#checkBoxOption3');
  await checkbox1.check();
  await checkbox2.check();
  await checkbox3.check();
  await expect(checkbox1).toBeChecked();
  await expect(checkbox2).toBeChecked();
  await expect(checkbox3).toBeChecked();

  // hide / show example
  const displayedText = page.locator('#displayed-text');
  await expect(displayedText).toBeVisible();
  await page.locator('#hide-textbox').click();
  await expect(displayedText).toBeHidden();
  await page.locator('#show-textbox').click();
  await expect(displayedText).toBeVisible();

  // confirm dialog handling
  const confirmPromise = page.waitForEvent('dialog');
  await page.locator('#confirmbtn').click();
  const confirmDialog = await confirmPromise;
  expect(confirmDialog.type()).toBe('confirm');
  await confirmDialog.accept();

  // simple alert handling
  const alertPromise = page.waitForEvent('dialog');
  await page.locator('#name').fill('Playwright');
  await page.locator('#alertbtn').click();
  const alertDialog = await alertPromise;
  expect(alertDialog.type()).toBe('alert');
  await alertDialog.accept();

  // mouse hover menu
  await page.locator('#mousehover').hover();
  const topLink = page.getByRole('link', { name: 'Top' });
  await expect(topLink).toBeVisible();

  // iframe content validation
  const frame = page.frameLocator('#courses-iframe');
  const lifetimeAccessLink = frame.locator("li a[href*='lifetime-access']").first();
  await expect(lifetimeAccessLink).toBeVisible();
  await lifetimeAccessLink.click();
  await expect(frame.locator('.text h2')).toBeVisible();
});

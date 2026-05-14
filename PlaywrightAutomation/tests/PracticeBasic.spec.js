const {test,expect} = require('@playwright/test');

test('Basic operation',async ({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/");  

  //close the current page 
  //await page.close();

  //Refreshes the current page
  await page.reload();

  // Returns the current page URL
  console.log(page.url());

  // Returns the title of the current page
  console.log('Page Title;',await page.title());

  //Drag & drop 
  await page.dragAndDrop('#draggable','#droppable');
});
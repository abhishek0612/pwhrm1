# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Clientapp.spec.js >> web Client App login
- Location: tests\Clientapp.spec.js:3:6

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('.user__name [type=\'text\']').first()
Expected: "abhijames2@yopmail.com"
Error: element(s) not found

Call log:
  - Expect "toHaveText" with timeout 40000ms
  - waiting for locator('.user__name [type=\'text\']').first()

```

# Test source

```ts
  1   | const {test,expect}= require('@playwright/test');
  2   | 
  3   | test.only('web Client App login',async ({page})=>
  4   | {
  5   | const email ="abhijames2@yopmail.com";
  6   | const productName= "ZARA COAT 3";
  7   | const products = page.locator(".card-body");
  8   | await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  9   | await page.locator("#userEmail").fill(email);
  10  | await page.locator("#userPassword").fill("Test@123");
  11  | await page.locator("[name='login']").click();
  12  | await page.waitForLoadState('networkidle');
  13  | await page.locator(".card-body b").first().waitFor();
  14  | const titles = await page.locator(".card-body b").allTextContents();
  15  | console.log('Count of products:',titles.length);
  16  | //console.log(page.getByText('ZARA COAT 3').textContent());
  17  | console.log(titles);
  18  | const count=  await  products.count();
  19  | 
  20  | for(let i=0;i<count;++i){
  21  | if(await products.nth(i).locator("b").textContent()===productName){
  22  |  await products.nth(i).locator("text= Add To Cart").click();
  23  |  break;
  24  | }
  25  | }
  26  | await page.pause();
  27  | await page.locator("[routerlink*='cart']").click();
  28  | //wait for another page 
  29  | await page.locator("div li").first().waitFor();
  30  | const bool= await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
  31  | expect(bool).toBeTruthy();
  32  | 
  33  | await page.locator('text=Checkout').click();
  34  | await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:150});
  35  | //const dropdown =page.locator(".ta-item");
  36  | //await dropdown.waitFor();
  37  | 
  38  | await page.locator(".ta-results button").first().waitFor();
  39  | const dropdown = page.locator(".ta-results");
  40  | const optionsCount = await dropdown.locator("button").count();
  41  | 
  42  | 
  43  | //const optionsCount = await dropdown.locator("button").count();
  44  | for(let i=0;i<optionsCount;++i){
  45  |  const text = await dropdown.locator("button").nth(i).textContent();
  46  | if(text.includes(" India")){
  47  | await dropdown.locator("button").nth(i).click();
  48  | break;
  49  | 
  50  | }
  51  | };
  52  | 
  53  | /*const creditcardNumber= page.locator("[class='input txt text-validated']").first();
  54  | await page.creditcardNumber.fill('6789738262826282');*/
  55  | 
> 56  | expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
      |                                                           ^ Error: expect(locator).toHaveText(expected) failed
  57  | await page.locator(".action__submit ").click();
  58  | 
  59  | const thankyouMessag = page.locator('.hero-primary');
  60  | console.log(await thankyouMessag.textContent());
  61  | await expect(thankyouMessag).toHaveText(" Thankyou for the order. ");
  62  | const orderId = await page.locator('.em-spacer-1 label').nth(1).textContent();
  63  | console.log(orderId);
  64  | 
  65  | //Click on order
  66  | //correct : await page.locator('button.btn-custom').nth(1).click();
  67  | await page.locator("button[routerlink*='myorders']").click();
  68  | const orderPage = await page.getByText('Your Orders').textContent();
  69  | console.log(orderPage);
  70  | 
  71  | //check order id on order page
  72  | /*const checkId = await page.getByText('69c28296f86ba51a6522db80');
  73  | console.log('oder id on order page',checkId.textContent());
  74  | 
  75  | if(checkId.isVisible()){
  76  | console.log('Order id is visible on oder page')
  77  | 
  78  | }
  79  | else{console.log('It is not visible')};
  80  | 
  81  | const orderList = await page.locator('tbody th').nth(5).textContent();
  82  |  if(orderList=='69c28296f86ba51a6522db80'){
  83  |  console.log('order id is presnt in order list');
  84  | 
  85  |  }
  86  |  else{console.log('order id is not presnt in order list');}*/
  87  | 
  88  | await page.locator("tbody").waitFor();
  89  | const rows = await page.locator("tbody tr")
  90  | 
  91  | for(let i=0;i<await rows.count(); ++i)
  92  |     {
  93  | const roworderId = await rows.nth(i).locator("th").textContent(); 
  94  | if(orderId.includes(roworderId)){
  95  |     await rows.nth(i).locator("button").first().click();
  96  | }}
  97  | 
  98  | //check order summary page 
  99  | const ordersummaryTitle = await page.locator('.email-title').first().textContent();
  100 | console.log(ordersummaryTitle);
  101 | 
  102 | const orderidDetails = await page.locator(".col-text").textContent();
  103 | expect(orderId.includes(orderidDetails)).toBeTruthy();
  104 | 
  105 | 
  106 | 
  107 | 
  108 | });
  109 | 
  110 | //2nd test
  111 | test('UI Controls',async({page})=>{
  112 | 
  113 | 
  114 | 
  115 | 
  116 | });
  117 | 
  118 | 
  119 | 
```
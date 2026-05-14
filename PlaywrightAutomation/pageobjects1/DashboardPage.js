class DashbaordPage{

constructor(page){
    this.page = page;
    this.products = page.locator(".card-body");
    this.productText= page.locator(".card-body b");
    this.cart = page.locator("[routerlink*='cart']");

}

async searchProductAddCart(productName){
    //await page.waitForLoadState('networkidle');
    //await page.locator(".card-body b").first().waitFor();
    const titles = await this.productText.allTextContents();
    console.log('Count of products:',titles.length);
    //console.log(page.getByText('ZARA COAT 3').textContent());
    console.log(titles);
    const count=  await this.products.count();
    
    for(let i=0;i<count;++i){
    if(await this.products.nth(i).locator("b").textContent()===productName){
     await this.products.nth(i).locator("text= Add To Cart").click();
     break;
    }
    }}

    async naviagateToCart(){
    await this.cart.click();

    }

}

module.exports = {DashbaordPage};
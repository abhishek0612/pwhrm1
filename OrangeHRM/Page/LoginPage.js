class LoginPage{

constructor(page){
    this.page = page;
    this.username =page.locator('#Username');
    this.password = page.locator('#Password');
    this.loginButton = page.locator('button#submit');
    

}
  async gotoLoginPage(){
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    }


async login(username,password){
await  this.username.fill();
await this.password.fill();
await this.loginButton.click();

}
}
class loginHRpages{

  constructor(page){
   this.page=page;
   this.username= page.locator('#Username');
   this.password=   page.locator('#password');
   this.loginButton = page.getByRole('button', {name:'Login'});
}

  async navigateURL(){
   await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  }

  async validlogin(userName,password){
  await this.username.fill(userName);
  await this.password.fill(password);
  await this.loginButton.click();

  }


}

module.exports= {loginHRpages};
class hrmFlow{

  constructor(page){
   this.page=page;
   this.username= page.getByPlaceholder('Username');
   this.password=   page.getByPlaceholder('Password');
   this.loginButton = page.getByRole('button', {name:'Login'});
   this.errorMessage = page.locator('.oxd-alert-content-text');
}

  async navigateURL(){
   await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  }

  async validlogin(userName,password){
  await this.username.fill(userName);
  await this.password.fill(password);
  await this.loginButton.click();
  
  }

  async errormessage(){

console.log(await this.errorMessage.textContent());
  }

  async bothfieldempty(){

    await this.loginButton.click();
  }

  }

module.exports= {hrmFlow};
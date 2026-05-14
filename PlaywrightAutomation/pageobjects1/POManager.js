const {LoginPage}  = require('./Loginpage');
const {DashbaordPage}= require('./DashboardPage');

class POManager {

    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage1 = new DashbaordPage(this.page);
    }
   
     getLoginPage()
    {
     return this.loginPage;

    }
    
    getDashboardPage()
    {

       return this.dashboardPage1; 
    }


}

module.exports = {POManager};
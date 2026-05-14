//const {test,expect,reuest} = require('@playwright/test');

class APIUtils{

    constructor(apiContext,loginPayload){

        this.apiContext = apiContext;
        this.loginPayload =loginPayload;
    }

  async  getToken(){
        const loginResponse = await  this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
 {
    data :this.loginPayload
})
//expect(loginResponse.ok()).toBeTruthy();
const loginResponseJson = await loginResponse.json();
token = loginResponseJson.token;
console.log(token);
return token;

    }

async createOrder(orderPayload){
const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
{
 data : orderPayload,
 headers : {
     'authorization' : this.getToken(),
     'content-type' :  'application/json'
},

})
const orderResponseJson = await orderResponse.json();
console.log(orderResponseJson)
orderID2 = orderResponseJson.orders[0];
return orderID2;

    }

}

module.exports = {APIUtils};

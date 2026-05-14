// @ts-check
import { defineConfig, devices } from '@playwright/test';
projects : [
{
  name : 'Safari Execution',
use: {
    browserName : 'webkit',
    headless: false,
    //screenshot : 'on',
   // trace :'on',
    screenshot: 'only-on-failure',
     video: 'retain-on-failure',
    trace: 'retain-on-failure',
    // baseURL: 'https://www.yoururl.com'
    ...devices['iPhone 11 Pro Max'], 
  }
},
{

  name : 'chrome',
  use : {
    browserName : 'chromium',
    headless : false,
    screenshot : 'on',
    trace : 'on',
   // viewport : {width:  720,height:720},
    ...devices['Galaxy S5'],

  }


}


]

const config=({
  testDir: './tests',
  timeout: 50*1000,
  expect :{
    timeout: 40*1000,
  },
  //reporter: 'html',
 
  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ]

  

});

module.exports = config


// @ts-check
import { defineConfig, devices } from '@playwright/test';


const config=({
  testDir: './tests',
  timeout: 50*1000,
  expect :{
    timeout: 40*1000,
  },
  reporter: 'html',
 use: {
    browserName : 'chromium',
    headless: false,
    //screenshot : 'on',
   // trace :'on',
    screenshot: 'only-on-failure',
     video: 'retain-on-failure',
    trace: 'retain-on-failure',
    // baseURL: 'https://www.yoururl.com'
  },
  /*reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ]*/

  

});

module.exports = config


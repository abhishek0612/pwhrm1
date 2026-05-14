// @ts-check
import { defineConfig, devices } from '@playwright/test';
projects : [

{

  name : 'chrome',
  use : {
    browserName : 'chromium',
    headless : false,
    screenshot : 'on',
    trace : 'on',
    video : 'retain-on-failure',
   // viewport : {width:  720,height:720},
    ...devices['Galaxy S5'],
    viewport : {width: 720,height:720}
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


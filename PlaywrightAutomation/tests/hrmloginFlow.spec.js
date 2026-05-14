import { test, expect } from "@playwright/test";
//import {loginHRpages} from "../pageobjects1/loginHRpages";
const {hrmFlow} = require('../pageobjects1/hrmFlow');

test('validLogin', async ({ page }) => {
  const loginInput = new hrmFlow(page);

  await loginInput.navigateURL();
  await loginInput.validlogin('Admin', 'admin123');

});

test('InvalidLogin', async ({ page }) => {
  const loginInput = new hrmFlow(page);

  await loginInput.navigateURL();
  await loginInput.validlogin('abhitest', 'pandey');
  await loginInput.errormessage();


});

test.afterAll('bothfileds empty', async ({ page }) => {
  const loginInput = new hrmFlow(page);

  await loginInput.navigateURL();
  await loginInput.bothfieldempty();

});

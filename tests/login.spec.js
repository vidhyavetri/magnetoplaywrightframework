const { expect } = require('@playwright/test');
const { test } = require('../fixtures/testfixture');
const configdata = require('../config/env');
const logindata = require('../testdata/data.json');
const testdata = require('../fixtures/testdata.json');
for (const data of testdata) {
  test(`login with valid credentials for ${data.username}`, async ({ page, loginpage }) => {
    await page.goto(configdata.url);
    await loginpage.login(data.username, data.password);
    await expect(page).toHaveURL(/inventory\.html/);
  });
}

test('add to cart and checkout', async ({ page, loginpage, productpage }, testInfo) => {
  await page.goto(configdata.url);
  await loginpage.login(logindata.username, logindata.password);
  await productpage.addtocartclick();
  await productpage.checkoutclick(
    logindata.firstname,
    logindata.lastname,
    logindata.postcode
  );
  await expect(page).toHaveURL(/checkout-step-two\.html/);
  await page.screenshot({
    path: testInfo.outputPath('checkout-overview.png'),
    fullPage: true
  });
  await productpage.finishCheckout();
  await expect(page).toHaveURL(/checkout-complete\.html/);
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});
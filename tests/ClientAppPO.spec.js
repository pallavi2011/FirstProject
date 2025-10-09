const {test, expect} = require('@playwright/test');
const {POManager} = require('../pageobjects/POManager');
const dataset = JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')));


for(const data of dataset){
test(`Client test for product ${data.productName}`, async ({page}) => {
    const poManager = new POManager(page);
    //js file- Login js, DashboardPage
     const products = page.locator(".card-body");
     const loginPage = poManager.getLoginPage();
     await loginPage.goTo();
     await loginPage.validLogin(data.username,data.password);
     const dashboardPage = poManager.getDashboardPage();
     await dashboardPage.searchProductAddCart(data.productName);
     await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderId);
   await dashboardPage.navigateToOrders();
   const ordersHistoryPage = poManager.getOrdersHistoryPage();
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

})
}


test('UI controls Test', async ({page}) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   const userName = page.locator('#username');
    const signInBtn = page.locator('#signInBtn');
    const password = page.locator('[type="password"]');
    const documentLink = page.locator('a[href*="documents-request"]');
     await userName.fill('rahulshetty');
     await password.fill('learning');
    
     const dropdown = page.locator('select.form-control');
     await dropdown.selectOption('consult');

    await page.locator('.radiotextsty').last().click();
    await page.locator('#okayBtn').click();
await page.locator('#terms').click();
await expect(page.locator('#terms')).toBeChecked();
await page.locator('#terms').uncheck();
expect(page.locator('#terms')).not.toBeChecked();

await expect(documentLink).toHaveAttribute('class','blinkingText');
    // await page.pause();

})

test('Child window Test', async ({browser}) => {
    const context =  await browser.newContext();
    
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
     const documentLink = page.locator('a[href*="documents-request"]');
     const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click(), // Opens a new tab
     ]);
    
     const text = await newPage.locator('.red').textContent();
        console.log(text);
        const arrayText = text.split('@');
        const domain = arrayText[1].split(' ')[0];
        console.log(domain);
        await page.locator('#username').fill(domain);
        console.log( await page.locator('#username').inputValue());

     

   

})
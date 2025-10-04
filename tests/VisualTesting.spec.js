const {test, expect} = require('@playwright/test');



test('Visual Testing', async ({page}) => {
    await page.goto("https://google.com/");
    expect(await page.screenshot()).toMatchSnapshot('google.png');

})
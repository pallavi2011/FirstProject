const {test, expect} = require('@playwright/test');

class CheckoutPage{
    constructor(page){
        this.page = page;
        
        this.checkoutbtn = page.locator('text=Checkout')
       this.nameoncard = page.locator('div.field', { hasText: 'Name on Card' });
       this.coupon = page.locator('[name="coupon"]');
       this.country = page.locator("[placeholder*='Country']")
       this.options = page.locator('.ta-results');
       this.emailVerify = page.locator(".user__name [type='text']");
       this.submit = page.locator('.action__submit')
    }

    getProductLocator(productName){
        return this.page.locator(`h3:has-text("${productName}")`);
    }

    async fillDetails(name,couponText,countryName, email, productName){
        const bool = await this.getProductLocator(productName).isVisible();
        expect(bool).toBeTruthy();
        
        await this.checkoutbtn.click();
        this.nameoncard.locator('input').fill(name);
        await this.coupon.fill(couponText);
        
        await this.country.pressSequentially("ind", { delay: 150 });
        const options = this.options;
        await options.waitFor();
        const optionsCount = await options.locator('button').count();
            for(let i=0;i<optionsCount;i++){
                let text = await options.locator('button').nth(i).textContent();
                if(text === countryName){
                    await options.locator('button').nth(i).click();
                    break;
                }
            }
        
            expect(this.emailVerify.first()).toHaveText(email);
            await this.submit.click();
    }
}



module.exports = {CheckoutPage};
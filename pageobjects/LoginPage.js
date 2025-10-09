class LoginPage{
    constructor(page){
        this.page = page;
        this.signInButton =  page.getByRole('button', {name:'Login'});
        this.userEmail = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
    }

    async goTo(){
        await this.page.goto('https://rahulshettyacademy.com/client');
    }

    async validLogin(email,password){
        await this.userEmail.fill(email);
        await this.password.fill(password);
        await this.signInButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = {LoginPage};
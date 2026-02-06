export class BlanketWebApp {

    constructor(page) {
        this.page = page;
        this.getUserEmailLocator = page.locator('.row.activeUser .col');
        this.emailLocator = page.locator("[name='email']");
        this.passwordLocator = page.locator("[name='password']");
        this.loginBtnLocator = page.locator(".login-btn");
        this.errorLocator = page.getByTestId("globalErrorMessage");
        this.ApplyBtnLocator = page.locator("(//button[contains(@class,'mint text-h4')]//span)[2]");
        this.LogoutBtnLocator = page.locator("//div[@class = 'row activeUser']//button");
    }

    async getLoggedInUserInfo() {
        return await this.getUserEmailLocator.textContent();
    }

    async getgetLoggedInUserInfoLocator() {
        return await this.getUserEmailLocator;
    }

    async login(username, password) {
        await this.emailLocator.fill(username);
        await this.passwordLocator.fill(password);
        await this.loginBtnLocator.click();
    }

    async clickApplyBtn() {
        await this.ApplyBtnLocator.click();
    }

    async clickLogoutBtn() {
        await this.LogoutBtnLocator.click();
    }

    async getErrormessage() {
        return await this.errorLocator.textContent();
    }

}
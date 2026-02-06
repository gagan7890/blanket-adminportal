export class LoginPage {
    
    constructor(page) {
        this.page = page;
        this.userEmail = page.locator("[name='email-input']");
        this.userPassword = page.locator("[name='password-input']");
        this.loginBtn = page.getByRole('button', { name: 'Log in' });
        this.forgotPasswordBtn = page.getByTestId('forgot-password-link');
        this.emailForgotPage = page.locator("[name='forgot-email']");
        this.sendEmailBtn = page.getByRole('button', { name: 'Send reset email' });
        this.error = page.getByRole('dialog').getByTestId('error-message');
    }

    async loginIntoAdminPortal(adminusername, adminpassword) {
        await this.page.waitForTimeout(1000);
        await this.userEmail.fill(adminusername);  
        await this.userPassword.fill(adminpassword);
        await this.loginBtn.click();
    }

    async getInvalidCredentialsError(){
        return await this.error.textContent();
    }

    async goToForgotPasswordPage() {
        await this.forgotPasswordBtn.click();
    }

    async sendResetPasswordEmail(useremail) {
        await this.emailForgotPage.fill(useremail);
        await this.sendEmailBtn.click();
    }
    
}
 
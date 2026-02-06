export class ManagePolicies {
    
    constructor(page) {
        this.page = page;
        this.emailIdFirstColumn = page.locator("//div[@class='v-table__wrapper']/table/tbody/tr[1]/td[8]");
        this.openSavePrefrencesBtn = page.locator("#column-menu");
        this.subscriptionIdCheck = page.locator(".v-list-item-title").filter({hasText : 'Subscription Id'});
        this.savePreferenceBtn = page.getByRole('button', { name: 'Save preference' });
        this.successMsg = page.getByRole('status');
        this.editPolicyButton = page.locator("//div[@class='v-table__wrapper']/table/tbody/tr[1]/td[26]//i");
        this.dialogBox =  page.getByRole('dialog');
        this.updateReason = this.dialogBox.locator("//input[@name='updateReason']");
        this.policyStatusDropDown = this.dialogBox.locator('.v-field__input');
        this.policyStatusOptionNotTaken = page.getByRole('option').getByText('Not Taken', { exact: true });
        this.policyStatusOptionPayment = page.getByRole('option').getByText('Payment Issue', { exact: true });
        this.updateBtn = this.dialogBox.getByRole('button', { name: 'Update' });
        this.policyUpdateWarningMsg1 = page.locator("#polciy-message-1");
        this.policyUpdateWarningMsg2 = page.locator("#polciy-message-2");
        this.policyUpdateWarningMsg3 = page.locator("#polciy-message-3");
        this.confirmUpdateBtn = this.dialogBox.getByRole('button', { name: 'Confirm Update' });
        this.cancelUpdateBtn = this.dialogBox.getByRole('button', { name: 'Cancel' });
        this.pageItemBtn = page.locator(".v-select__selection-text");
        this.pageItemOption = page.getByRole('option').filter({hasText : '100'});
    }

    async getAllEmailIdsList() {
        await this.page.waitForLoadState('domcontentloaded');
        await this.pageItemBtn.last().click();
        await this.pageItemOption.click();
        return this.page.locator("//div[@class='v-table__wrapper']/table/tbody/tr/td[8]").allTextContents();
    }

    async saveUserPreferences() {
        await this.page.waitForLoadState('domcontentloaded'); 
        await this.openSavePrefrencesBtn.click();
        await this.subscriptionIdCheck.click();
        await this.savePreferenceBtn.click();
    }

    async verifySuccessMsg() {
        return (await this.successMsg.textContent()).trim();
    }

    async updatePolicyWithPaymentStatus() {
        await this.editPolicyButton.click();
        await this.updateReason.fill("Updating Policy");
        await this.policyStatusDropDown.nth(1).click();
        await this.policyStatusOptionPayment.click();
        await this.updateBtn.click();
        return await this.policyUpdateWarningMsg1.textContent();
    }

    async updatePolicyWithInforceStatus() {
        await this.editPolicyButton.click();
        await this.updateBtn.click();
        return await this.policyUpdateWarningMsg2.textContent();
    }

    async updatePolicyWithNotTakenStatus() {
        await this.editPolicyButton.click();
        await this.updateReason.fill("Updating Policy");
        await this.policyStatusDropDown.nth(1).click();
        await this.policyStatusOptionNotTaken.click();
        await this.updateBtn.click();
        return await this.policyUpdateWarningMsg3.textContent();
    }

    async clickCancelUpdateBtn() {
        await this.cancelUpdateBtn.click();
    }

    async clickConfirmUpdateBtn() {
        await this.confirmUpdateBtn.click();
    }
    
}
 
export class ManageUsers {
    
    constructor(page) {
        this.page = page;
        this.pageHeader = page.locator(".v-card-title");
        this.menuBtn = page.locator(".mdi-menu.mdi");
        this.addUserBtn = page.getByRole('button', { name: 'Add User' });
        this.userType = page.getByRole('dialog').getByRole('combobox');
        this.userTypeOptions = page.locator(".v-list-item-title");
        this.partnerType = page.getByRole('dialog').getByRole('combobox').filter({hasText : 'Partner Type'});
        this.partnerTypeOptions = page.locator(".v-list-item-title");
        this.partnerCategory = page.getByRole('dialog').getByRole('combobox').filter({hasText : 'Partner Category'});
        this.partnerCategoryOptions = page.locator(".v-list-item-title");
        this.partnerCategorySelected = page.locator(".v-select__selection .v-chip__content");
        this.bulkEmailBtn = page.getByRole('button', { name: 'Bulk Email' });
        this.bulkUploadBtn = page.getByRole('button', { name: 'Bulk Upload' });
        this.adminTab = page.locator(".v-btn__content").filter({hasText : 'Admin'});
        this.partnerTab = page.locator(".v-btn__content").filter({hasText : 'Partner'});
        this.headers = page.locator("//div[@class='v-table__wrapper']/table/thead/tr");
        this.viewPolicyBtn = page.getByRole('button', { name: 'View Policy' });
        this.copyURL = page.locator("//div[@class='v-table__wrapper']//tr[1]//td[17]//i[1]");
        this.uploadCSV = page.locator("//input[@accept='.csv']");
        this.bulkUploadError = page.locator('.v-alert__content');
        this.duplicateRecord = page.locator('.duplicate');
        this.searchUserField = page.locator("//div[@class='v-input__control']//div//div[3]//input[@class='v-field__input']");
        this.selectUserBtn  = page.locator("//div[@class='v-table__wrapper']//tr[1]//td[19]//i[1]");
        this.clickYesBtn = page.getByRole('dialog').getByRole('button', { name: 'Yes' });
        this.disableEnableUserBtn = page.locator(".v-selection-control__input");
        this.clickConfirmBtn = page.getByRole('dialog').getByRole('button', { name: 'Confirm' });
        this.successMsg = page.getByRole('status');
        this.editCustomer = page.locator("//div[@class='v-table__wrapper']//tr[1]//td[19]//i[2]");
        this.firtsName = page.getByRole('dialog').getByLabel('First Name');
        this.submitBtn = page.getByRole('dialog').getByRole('button', { name: 'Submit' });
        this.cancelBtn = page.getByRole('dialog').getByRole('button', { name: 'Cancel' });
        this.closeBtn = page.getByRole('dialog').getByRole('button', { name: 'Close' });
        this.bulkEmailTitle = page.getByRole('dialog').locator('.v-card-title');
        this.bulkEmailFields = page.locator('.v-overlay--active .v-field__input');
        this.bulkEmailSearch = page.getByPlaceholder('Search');
        this.bulkEmailCheckbox1 = page.getByText('gagandeep.singla+qaauto@trantorinc.com', { exact: true });
        this.bulkEmailCheckbox2 = page.getByText('gagandeep.singla+custsubtestcat@trantorinc.com', { exact: true });
        this.bulkEmailTemplate = page.getByRole('option').filter({hasText : 'CST Sub Partner Creation Notification / Welcome'});
    }

    async getPageHeader() {
        return await this.pageHeader.textContent();
    }

    async getHeadersList() {
        return await this.headers.textContent();
    }

    async searchUser(useremail) {
        await this.page.waitForURL('https://staging-admin.blanket.com/manage/users');
        await this.page.locator('.v-select__selection').last().click();
        await this.page.getByRole('option').filter({hasText : '100'}).click();
        await this.searchUserField.fill(useremail);
    }

    async getUserTypeOptions() {
        await this.addUserBtn.click();
        await this.userType.first().click();
        return await this.userTypeOptions.allTextContents();
    }

    async getPartnerCategorySelected() {
        await this.addUserBtn.click();
        await this.userType.click();
        await this.userTypeOptions.last().click();
        await this.partnerType.click();
        await this.partnerTypeOptions.nth(1).click();
        await this.partnerCategory.click();
        await this.partnerCategoryOptions.first().click();
        await this.partnerCategoryOptions.nth(1).click();
        return this.partnerCategorySelected.allTextContents();
    }

    async loginAsCustomer() {
        await this.selectUserBtn.click();
        await this.clickYesBtn.click();
    }

    async disbaleUser() {
        await this.disableEnableUserBtn.first().click();
        await this.clickConfirmBtn.click();
    }

    async enableUser() {
        await this.disableEnableUserBtn.first().click();
        await this.clickConfirmBtn.click();
    }

    async verifySuccessMsg() {
        await this.successMsg.isVisible();
        return (await this.successMsg.textContent()).trim();
    }

    async editCustomerUser(firstname) {
        await this.editCustomer.click();
        await  this.firtsName.clear();
        await  this.firtsName.fill(firstname);
        await this.submitBtn.click();
    }

    async clickViewPolicyBtn() {
        await this.viewPolicyBtn.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async goToPartnerTab() {
        await this.partnerTab.click();
    }

    async checkBulkUploadBtn() {
        return await this.bulkUploadBtn.isVisible();
    }

    async copyPartnerURL() {
        await this.copyURL.click();
        const clipboardText = await this.page.evaluate(async () => {
            return await navigator.clipboard.readText();
          });
          console.log(clipboardText); 
    }

    async bulkUploadCSV(filePath) {
        await this.bulkUploadBtn.click();
        await this.uploadCSV.setInputFiles(filePath);  
    }

    async getBulkUploadError() {
        return (await this.bulkUploadError.textContent()).trim();
    }

    async verifyDuplicateRecords() {
        return await this.duplicateRecord.first().isVisible();
    }

   async clickCancelBtn() {
    await this.cancelBtn.click();
   }

   async sendBulkEmails() {
    await this.bulkEmailBtn.click();
    await this.bulkEmailFields.first().click();
    await this.page.waitForTimeout(1000);
    await this.bulkEmailSearch.fill("gagan");
    await this.bulkEmailCheckbox1.click();
    await this.bulkEmailCheckbox2.click();
    await this.bulkEmailTitle.click();
    await this.page.waitForTimeout(1000);
    await this.bulkEmailFields.last().click();
    await this.bulkEmailTemplate.click();
    await this.submitBtn.click();
   }

   async clickCloseBtn() {
    await this.closeBtn.click();
   }
    
}
 
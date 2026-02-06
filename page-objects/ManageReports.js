export class ManageReports {
    
    constructor(page) {
        this.page = page;
        this.manageReportspageHeader = 'h3';
        this.clickHumaniaReportTab = page.locator("//button[@value='datafeed']");
        this.humaniaReportDownloadBtn = page.getByText('Download', { exact: true });
        this.reportList = page.locator(".mdi-menu-down");
        this.reportTypeOptions = page.locator('.v-field__input');
        this.reportTypeAdvisor = page.locator('.v-list-item-title').filter({ hasText: 'Advisor Sales Activity Report' });
        this.reportTypeSales = page.locator('.v-list-item-title').filter({ hasText: 'Blanket Sales Report' });
        this.reportTypeRep = page.locator('.v-list-item-title').filter({ hasText: 'Rep Sales Activity Report' });
        this.reportTypeKnockout = page.locator('.v-list-item-title').filter({ hasText: 'Knockout Report' });  
        this.reportTypeAbandon = page.locator('.v-list-item-title').filter({ hasText: 'Abandoned Applications' }); 
        this.startDate = page.getByPlaceholder('Start Date');
        this.endDate = page.getByPlaceholder('End Date');
        this.downloadBtn = page.getByRole('button', { name: ' Download csv ' });
        this.emailReportBtn = page.getByRole('button', { name: 'Email report' });
        this.dialogBox =  page.getByRole('dialog');
        this.successMsg = page.getByTestId('global-message');
        this.errorMsg = this.dialogBox.getByTestId('report-error');
        this.dialogCloseBtn = this.dialogBox.getByRole('button', { name: 'Close' });
    }

    async openReportTypeList() {
        await this.page.waitForSelector(this.manageReportspageHeader);
        await this.reportList.last().click();
    }

    async getReportList() {
        await this.page.waitForLoadState('domcontentloaded');
        const report_list = await this.reportTypeOptions.nth(1).allTextContents();
        return report_list;
    }

    async selectAdvisorSalesReport() {
        await this.reportTypeAdvisor.click();
    }

    async selectBlanketSalesReport() {
        await this.reportTypeSales.click();
    }

    async selectDeletedReport() {
        await this.reportTypeOptions.nth(3).click();
    }

    async selectKnockoutReport() {
        await this.reportTypeKnockout.click();
    }

    async selectRepSalesReport() {
        await this.reportTypeRep.click();
    }

    async selectAbandonReport() {
        await this.reportTypeAbandon.click();
    }

    async clickDownloadBtn() {
        await this.downloadBtn.click();
    }

    async clickEmailReportBtn() {
        await this.emailReportBtn.click();
    }

    async verifyExportReportMsg() {
        if (await this.successMsg.isVisible()) {
            return await this.successMsg.innerText();
          }
        else {
            return "No data found";
        }
    }

    async verifyReportDownloadedMsg() {
        return (await this.errorMsg.textContent()).trim();
    }

    async verifyNoDataMsgForReports(date) {
        await this.reportTypeOptions.nth(2).click();
        await this.startDate.fill(date);
        await this.endDate.fill(date);
        await this.downloadBtn.click();
        return (await this.errorMsg.textContent()).trim();
    }

    async clickDialogCloseBtn(){
        await this.dialogCloseBtn.click();
    }

    async goToHumaniaReportTab(){
        await this.page.waitForTimeout(3000);
        await this.clickHumaniaReportTab.click();
    }

    async downloadHumaniaReport(){
        await this.humaniaReportDownloadBtn.first().click();
    }
     
}
 
export class DashboardPage {
    
    constructor(page) {
        this.page = page;
        this.pageTitle = page.locator(".mb-1");
        this.dashboardPageHeader = '.mb-1';
        this.menuBtn = page.locator(".mdi-menu.mdi");
        this.menuOptionsList = page.locator(".v-list-item-title.text-style");
        this.manageUsers = page.getByText('Manage Users');
        this.managePolices = page.getByText('Manage Policies');
        this.manageReports = page.getByText('Manage Reports');
        this.manageRoles = page.getByText('Manage Roles');
        this.manageSettings = page.getByText('Manage Settings');
        this.menuOptions = page.locator("//span[@class='text-style']");
        this.refreshDataBtn = page.locator(".mdi-refresh");
        this.profileBtn = page.locator("//button[@aria-label='User Profile']");
        this.logoutBtn = page.locator(".v-list-item__content").filter({hasText : 'Logout'});
        this.successMsg = page.getByRole('status');
        this.langSwitch = page.locator('.lang-switcher');
        this.currentLang = page.locator('.v-select__selection-text');
        this.langEN = page.getByRole('option').filter({hasText : 'EN'});
        this.langFR = page.getByRole('option').filter({hasText : 'FR'});
    }

    async getPageTitle() {
        return (await this.pageTitle.textContent()).trim();
    }

    async getMenuOptions() {
        await this.page.waitForSelector(this.dashboardPageHeader);
        await this.menuBtn.click();
        const menu_options = await this.menuOptionsList.allTextContents();
        return await menu_options;     
    }

    async goToManageUsersPage() {
        await this.page.waitForSelector(this.dashboardPageHeader);
        await this.menuBtn.click();
        await this.manageUsers.click();
        await this.menuBtn.click();
    }

    async goToManagePoliciesPage() {
        await this.page.waitForSelector(this.dashboardPageHeader);
        await this.menuBtn.click();
        await this.managePolices.click();
        await this.menuBtn.click();
    }

    async goToManageReportsPage() {
        await this.page.waitForSelector(this.dashboardPageHeader);
        await this.menuBtn.click();
        await this.manageReports.click();
        await this.menuBtn.click();
    }

    async goToManageRolesPage() {
        await this.page.waitForSelector(this.dashboardPageHeader);
        await this.menuBtn.click();
        await this.manageRoles.click();
    }

    async goToManageSettingsPage() {
        await this.page.waitForSelector(this.dashboardPageHeader);
        await this.menuBtn.click();
        await this.manageSettings.click();
        await this.menuBtn.click();
    }
    
    async logoutFromAdminPortal() {
        await this.profileBtn.click();
        await this.logoutBtn.click();
    }

    async clickRefreshDataBtn() {
        await this.refreshDataBtn.click();
    }

    async verifyLangSwticherIsVisible() {
        await this.page.waitForSelector(this.dashboardPageHeader);
        return await this.langSwitch.isVisible();
    }

    async verifySuccessMsg() {
        return (await this.successMsg.textContent()).trim();
    }

    async changeLanguage() {
        const current_lang = await this.currentLang.first().textContent();
        if(current_lang === 'EN') {
            await this.langSwitch.click();
            await this.langFR.click();
        }
        else {
            await this.langSwitch.click();
            await this.langEN.click();
        }

    }

}
 
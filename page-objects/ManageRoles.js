export class ManageRoles {
    
    constructor(page) {
        this.page = page;
        this.createRoleBtn = page.getByRole('button', { name: ' Create Role ' });
        this.createRoleTitle = page.locator(".v-card-title.text-h6");
        this.editRoleBtn = page.locator("//div[@class='v-table__wrapper']/table/tbody/tr[1]/td[3]//i");
        this.dialogBox =  page.getByRole('dialog');
        this.roleNameField = this.dialogBox.getByLabel('Role Name');
        this.accessiblePageField = this.dialogBox.getByRole('combobox').filter({ hasText: 'Accessible Pages' });
        this.accessiblePageOption = page.getByRole('option').filter({ hasText: 'Dashboard' });
        this.permissionsField = this.dialogBox.getByRole('combobox').filter({ hasText: 'Permissions' });
        this.permissionsFieldOption = page.getByRole('option').filter({ hasText: 'Add Admin' });
        this.reportsField = this.dialogBox.getByRole('combobox').filter({ hasText: 'Available Reports' });  
        this.reportsFieldOption = page.getByRole('option').filter({ hasText: 'All Time Report' });
        this.dialogCreateRoleBtn = this.dialogBox.getByRole('button', { name: 'Create Role ' });
        this.dialogUpdateRoleBtn = this.dialogBox.getByRole('button', { name: 'Update' }); 
        this.successMsg = page.getByRole('status');
    }

    async createNewRole(rolename) {
        await this.createRoleBtn.click();
        await this.roleNameField.fill(rolename);
        await this.accessiblePageField.click();
        await this.accessiblePageOption.click();
        await this.createRoleTitle.click();
        await this.permissionsField.click();
        await this.permissionsFieldOption.click();
        await this.createRoleTitle.click();
        await this.reportsField.click();
        await this.reportsFieldOption.click();
        await this.dialogCreateRoleBtn.click();
    }

    async editRole() {
        await this.editRoleBtn.click();
        // await this.accessiblePageField.click();
        // await this.accessiblePageOption.click();
        // await this.createRoleTitle.click();
        await this.dialogUpdateRoleBtn.click();
    }

    async verifySuccessMsg() {
        return (await this.successMsg.textContent()).trim();
    }
    
}

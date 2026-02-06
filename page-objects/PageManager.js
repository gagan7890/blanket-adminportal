import { test as base} from '@playwright/test';
import { LoginPage } from '../page-objects/LoginPage';
import { DashboardPage } from '../page-objects/DashboardPage';
import { ManagePolicies } from '../page-objects/ManagePolicies';
import { ManageReports } from '../page-objects/ManageReports';
import { ManageRoles } from '../page-objects/ManageRoles';
import { ManageUsers } from '../page-objects/ManageUsers';

export const test = base.extend({
        loginPage : async({page}, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

        dashboardPage : async({page}, use) => {
        const dashboardPage = new DashboardPage(page);
        await use(dashboardPage)
    },

        managePolicies : async({page}, use) => {
        const managePolicies = new ManagePolicies(page);
        await use(managePolicies);
    },

        manageRoles : async({page}, use) => {
        const manageRoles = new ManageRoles(page);
        await use(manageRoles);
    },

        manageReports : async({page}, use) => {
        const manageReports = new ManageReports(page);
        await use(manageReports)
    },

        manageUsers : async({page}, use) => {
        const manageUsers = new ManageUsers(page);
        await use(manageUsers);
    }

})

export const expect = test.expect;
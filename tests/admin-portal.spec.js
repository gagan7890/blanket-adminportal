import { test, expect } from '../page-objects/PageManager';
import { CATermForm } from '../page-objects/CATermForm';
import { BlanketWebApp } from '../page-objects/BlanketWebApp';
import { testData } from '../utils/test-data.json';
import { userData } from '../utils/user-data';

test.describe('Admin Portal: Test cases without login', async () => {

    test.beforeEach('Open login page of Admin portal', async ({ page, loginPage }) => {
        await page.goto('/login');
        
    });

    test('BL-T212: Admin shall able to login into admin portal with valid username & password.', async ({ loginPage, dashboardPage }) => {
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.adminpass);
        expect(await dashboardPage.getPageTitle()).toBe("Dashboard");
    });
    
    test('BL-T213: Admin shall not be allowed to login into admin portal with invalid username & password.', async ({ loginPage }) => {
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.invalidpass);
        expect(await loginPage.getInvalidCredentialsError()).toBe("Invalid credentials");
    });

    test('BL-T202: Super or sub partners users shall not be allowed to use the bulk upload partners feature.', async ({ loginPage, dashboardPage, manageUsers }) => {
        await loginPage.loginIntoAdminPortal(testData.superpartner, testData.superpartnerpass);

        await dashboardPage.goToManageUsersPage();
        await manageUsers.goToPartnerTab();
        expect (await manageUsers.checkBulkUploadBtn()).toBeFalsy();
        await dashboardPage.logoutFromAdminPortal();

        await loginPage.loginIntoAdminPortal(testData.subpartner, testData.subpartnerpass);
        expect(await dashboardPage.getMenuOptions()).not.toContainEqual('Manage Users');
    });

    test('BL-T226: Admin portal menu options shall be displayed as per user type.', async ({ loginPage, dashboardPage }) => {
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.adminpass);
        expect(await dashboardPage.getMenuOptions()).toContainEqual ('Dashboard', 'Manage Users', 'Manage Policies', 'Manage Reports', 'Manage Roles','Manage Settings');
        await dashboardPage.logoutFromAdminPortal();
        await loginPage.loginIntoAdminPortal(testData.superpartner, testData.superpartnerpass);
        expect(await dashboardPage.getMenuOptions()).toContainEqual('Dashboard', 'Manage Users', 'Manage Policies', 'Manage Reports');
        await dashboardPage.logoutFromAdminPortal();
        await loginPage.loginIntoAdminPortal(testData.subpartner, testData.subpartnerpass);
        expect(await dashboardPage.getMenuOptions()).toContainEqual('Dashboard', 'Manage Policies', 'Manage Reports');
        await dashboardPage.logoutFromAdminPortal();
    });

    test('BL-T244: Licensed partner shall have ability to create customers and unlicensed partners shall not be allowed access manage users page.', async ({ loginPage, dashboardPage, manageUsers }) => {
        await loginPage.loginIntoAdminPortal(testData.superpartner, testData.superpartnerpass);
        await dashboardPage.goToManageUsersPage();
        expect(await manageUsers.getUserTypeOptions()).toContainEqual("Customer");
        await manageUsers.clickCancelBtn();

        await dashboardPage.logoutFromAdminPortal();
        await loginPage.loginIntoAdminPortal(testData.unlicensedSuperPartner, testData.unlicensedPass);
        expect(await dashboardPage.getMenuOptions()).not.toContainEqual('Manage Users');
    });
   
    test.skip('BL-T240: Application shall give user a button to refresh/reload the lastest data in admin portal.', async ({ loginPage, dashboardPage }) => {
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.adminpass);
        await dashboardPage.clickRefreshDataBtn();
        expect(await dashboardPage.verifySuccessMsg()).toBe("Data refreshed successfully!");
    });

    test('BL-T248: Admin/partner users shall have option to change language to FR or vice versa in admin portal.', async ({ loginPage, dashboardPage }) => {
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.adminpass);
        expect(await dashboardPage.verifyLangSwticherIsVisible()).toBeTruthy();
        await dashboardPage.changeLanguage();
        expect(await dashboardPage.getPageTitle()).toEqual("Tableau de bord");
    });

    test('BL-T253: Admin user shall have an ability to create new role or update any role from manage roles page.', async ({ dashboardPage, loginPage, manageRoles }) => {
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.adminpass);
        await dashboardPage.goToManageRolesPage();

        await manageRoles.editRole();
        expect(await manageRoles.verifySuccessMsg()).toBe("Role saved successfully!");
    });

});

test.describe('Admin Portal: Manage users Page test cases', async () => {

    test.beforeEach('Run flow till dashboard page', async ({ page, loginPage }) => {
        await page.goto('/login');
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.adminpass);
    });

    test.skip('BL-T125: Partner user is landing on CA term product page after hitting the partner link.', async ({ dashboardPage, manageUsers }) => {
        await dashboardPage.goToManageUsersPage();
       
        await manageUsers.goToPartnerTab();
        await manageUsers.copyPartnerURL();   
                   
    });

    test('BL-T164: All duplicate email ids in csv file shall get highlighted in red color and display on top while bulk uploading partners through csv.', async ({ dashboardPage, manageUsers }) => {
        await dashboardPage.goToManageUsersPage();

        await manageUsers.goToPartnerTab();
        //await adminPartnershipsPage.bulkUploadCSV('/opt/files/DuplicatePartnersEmailids.csv');
        await manageUsers.bulkUploadCSV('C:/Users/gagandeep.singla/Downloads/bulk_upload_upated_invalid.csv');
        expect (await manageUsers.getBulkUploadError()).toBe("CSV file contains incorrect or missing headers.");
        await manageUsers.clickCloseBtn();
        await manageUsers.bulkUploadCSV('C:/Users/gagandeep.singla/Downloads/bulk_upload_upated_duplicate.csv');
        expect (await manageUsers.verifyDuplicateRecords()).toBeTruthy();  
    });

    test('BL-T188: Super admin shall be allowed to select any user & able to purchase CA term life policy on selected user behalf.', async ({ context, dashboardPage, manageUsers }) => {
        await dashboardPage.goToManageUsersPage();

        await manageUsers.searchUser("gagandeep.singla+sqlqa1@trantorinc.com"); 
        const pagePromise = context.waitForEvent('page');
        await manageUsers.loginAsCustomer();
        const newPage = await pagePromise;

        const blanketWebApp = new BlanketWebApp(newPage);
        expect(await blanketWebApp.getLoggedInUserInfo()).toContain(" You are loggedin as: gagandeep.singla+sqlqa1@trantorinc.com ");
        await blanketWebApp.clickApplyBtn();
        expect(newPage.url()).toBe("https://staging.blanket.com/quote");

        const catermform = new CATermForm(newPage);
        await catermform.acceptCookies();
        await catermform.fillQuotePage(userData.date, userData.feet, userData.inches, userData.weight);
        await catermform.fillPreApplicationPage(userData.firstName, userData.lastName, userData.houseAddress, userData.phoneNumber)
        await catermform.fillNeedsAssessmentPage(userData.income);
        await catermform.fillConfirmPaymentPage();
        await catermform.fillLifestyleQuestionsPage(userData.drinks);
        await catermform.fillMedicalQuestionsPage();
        await catermform.fillReviewAnswersPage();
        await catermform.fillPersonalStatementPage();
        await catermform.fillBeneficiaryPage();
        await catermform.fillConfirmIdentityPage(userData.passportNo)
        await catermform.fillPaymentPage(userData.cardName, userData.cardNo, userData.expiryDate, userData.cvv);
        expect(await catermform.getThanksMsg()).toEqual('Thank you for your purchase! Your policy documents will be sent to you by email. You can view your policy  here.');
        expect(newPage.url()).toContain("https://staging.blanket.com/canadianterm/survey/thanks");
        expect(await blanketWebApp.getgetLoggedInUserInfoLocator()).not.toBeVisible();
    });

    test('BL-T189: Super admin shall be moved to his own account after logging out selected user account.', async ({ context, dashboardPage, manageUsers }) => {
        await dashboardPage.goToManageUsersPage();
        
        await manageUsers.searchUser("gagandeep.singla+sqlqa1@trantorinc.com"); 
        const pagePromise = context.waitForEvent('page');
        await manageUsers.loginAsCustomer();
        const newPage = await pagePromise;;
        const blanketWebApp = new BlanketWebApp(newPage);
        await blanketWebApp.clickLogoutBtn();
        await newPage.waitForURL('https://staging.blanket.com/');
        expect(await blanketWebApp.getgetLoggedInUserInfoLocator()).not.toBeVisible();
    });

    test('BL-T206: Admin shall have ability to disable any user from manage users page in admin portal.', async ({ context, dashboardPage, manageUsers }) => {
        await dashboardPage.goToManageUsersPage();

        expect(await manageUsers.getPageHeader()).toBe("Manage Users");
        await manageUsers.searchUser("gagandeep.singla+sqlqa_nouse@trantorinc.com"); 
        await manageUsers.disbaleUser();
        expect(await manageUsers.verifySuccessMsg()).toBe("User status updated successfully");
        
        const newPage = await context.newPage();
        const blanketWebApp = new BlanketWebApp(newPage);
        await newPage.goto(testData.Web_App_URL);
        await blanketWebApp.login(testData.webUsername, testData.webPassword);
        expect(await blanketWebApp.getErrormessage()).toBe("Your account is currently inactive, please connect with administrator");

        await manageUsers.searchUser("gagandeep.singla+sqlqa_nouse@trantorinc.com"); 
        await manageUsers.enableUser();
        expect(await manageUsers.verifySuccessMsg()).toBe("User status updated successfully");
    });

    test('BL-T208: Admin shall be able to view all user details under Manage user page in admin portal.', async ({ page, dashboardPage, manageUsers, managePolicies }) => {
        await dashboardPage.goToManageUsersPage();

        expect(await manageUsers.getHeadersList()).toBe("Open ApplicationsFirst NameLast NameEmailPhone NumberPreferred languageDOBCreated DateHeightWeight (Pounds)GenderCountryAddressCityProvinceZip CodeCA Term PoliciesDisabledActions");
        await manageUsers.searchUser("gagandeep.singla+sqlqa1@trantorinc.com"); 
        await manageUsers.clickViewPolicyBtn();
        await page.waitForTimeout(2000);
        const user_emails = await managePolicies.getAllEmailIdsList();
        const expectedEmail = 'gagandeep.singla+sqlqa1@trantorinc.com';
        user_emails.forEach(user_emails => expect(user_emails).toBe(expectedEmail));
    });

    test('BL-T223: Admin user shall have an ability to update any user info on Manage users page.', async ({ dashboardPage, manageUsers }) => {
        await dashboardPage.goToManageUsersPage();

        expect(await manageUsers.getPageHeader()).toBe("Manage Users");
        await manageUsers.searchUser("gagandeep.singla+sqlqa1@trantorinc.com"); 
        await manageUsers.editCustomerUser("Test Auto");
        expect(await manageUsers.verifySuccessMsg()).toBe("User with gagandeep.singla+sqlqa1@trantorinc.com Updated Successfully");
    });

    test('BL-T233: Super admin shall able to link a super partner with multiple partner categories.', async ({ dashboardPage, manageUsers }) => {
        await dashboardPage.goToManageUsersPage();

        expect(await manageUsers.getPartnerCategorySelected()).toContainEqual("CST");
    });

    test('BL-T250: Admin user shall option to send emails in bulk from manage users page.', async ({ dashboardPage, manageUsers }) => {
        await dashboardPage.goToManageUsersPage();
       
        await manageUsers.sendBulkEmails();  
        expect(await manageUsers.verifySuccessMsg()).toBe("Bulk email sent successfully");
    });

});

test.describe('Admin Portal: Manage Policies Page test cases', async () => {

    test.beforeEach('Run flow till dashboard page', async ({ page, loginPage }) => {
        await page.goto('/login');
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.adminpass);
    });

    test('BL-T217: Admin shall have ability to update any policy details on "Manage Policies" page in admin portal.', async ({ dashboardPage, managePolicies }) => {
        await dashboardPage.goToManagePoliciesPage();
        
        expect(await managePolicies.updatePolicyWithInforceStatus()).toBe("I confirm that the client is configured correctly in Chargover.");
        await managePolicies.clickCancelUpdateBtn();
        expect(await managePolicies.updatePolicyWithPaymentStatus()).toBe("Please contact the client and update Chargeover accordingly.");
        await managePolicies.clickCancelUpdateBtn();
        expect(await managePolicies.updatePolicyWithNotTakenStatus()).toBe("You are cancelling the policy and this action is irreversible.");
        await managePolicies.clickConfirmUpdateBtn();
        expect(await managePolicies.verifySuccessMsg()).toBe("Your request for status change has been created successfully");
    });

});

test.describe('Admin Portal: Manage Reports Page test cases', async () => {

    test.beforeEach('Open login page of Admin portal', async ({ page, loginPage }) => {
        await page.goto('/login');
    });

    test('BL-T156: Admin shall have ability to download the Blanket sales report.', async ({ loginPage, dashboardPage, manageReports }) => {
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.adminpass);
        await dashboardPage.goToManageReportsPage();
       
        await manageReports.openReportTypeList();
        await manageReports.selectBlanketSalesReport();
        await manageReports.clickDownloadBtn();
        expect(await manageReports.verifyExportReportMsg()).toMatch(/File downloaded successfully!|No data found/);
    });

    test('BL-T163: Admin shall have ability to download the users knockout report.', async ({ loginPage, dashboardPage, manageReports }) => {
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.adminpass);
        await dashboardPage.goToManageReportsPage();
       
        await manageReports.openReportTypeList();
        await manageReports.selectKnockoutReport();
        await manageReports.clickDownloadBtn();
        expect(await manageReports.verifyExportReportMsg()).toMatch(/File downloaded successfully!|No data found/);
    });

    test('BL-T197: Admin shall have ability to download the Humania Report.', async ({ loginPage, dashboardPage, manageReports }) => {
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.adminpass);
        await dashboardPage.goToManageReportsPage();
       
        await manageReports.goToHumaniaReportTab();
        await manageReports.downloadHumaniaReport();
        expect(await manageReports.verifyExportReportMsg()).toMatch(/File downloaded successfully!|No data found/);
    });

    test('BL-T236: Admin have ability to email reports from manage reports page. ', async ({ loginPage, dashboardPage, manageReports }) => {
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.adminpass);
        await dashboardPage.goToManageReportsPage();

        await manageReports.openReportTypeList();
        await manageReports.selectBlanketSalesReport();
        await manageReports.clickEmailReportBtn();
        expect(await manageReports.verifyExportReportMsg()).toMatch(/Email sent successfully.|No data found/);
    });

    test('BL-T243: Admin shall have ability to download the Advisor Sales Activity Report and Rep Sales Activity Report.', async ({ loginPage, dashboardPage, manageReports }) => {
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.adminpass);
        await dashboardPage.goToManageReportsPage();

        await manageReports.openReportTypeList();
        expect(await manageReports.getReportList()).toContainEqual('Select', 'Advisor Sales Activity Report','Blanket Sales Report','Deleted Report','Knockout Report','Rep Sales Activity Report');
        await manageReports.selectAdvisorSalesReport();
        await manageReports.clickDownloadBtn();
        expect(await manageReports.verifyExportReportMsg()).toMatch(/File downloaded successfully!|No data found/);
    });

    test('BL-T245: Unlicensed super or sub partner user shall have ability to download the "Rep sales activity" report.', async ({ loginPage, dashboardPage, manageReports }) => {
        await loginPage.loginIntoAdminPortal(testData.unlicensedSuperPartner, testData.unlicensedPass);
        await dashboardPage.goToManageReportsPage();

        await manageReports.openReportTypeList();
        expect(await manageReports.getReportList()).toContainEqual('Select','Rep Sales Activity Report');
        await manageReports.selectRepSalesReport();
        await manageReports.clickDownloadBtn();
        expect(await manageReports.verifyExportReportMsg()).toMatch(/File downloaded successfully!|No data found/);
        await manageReports.clickDialogCloseBtn();

        await dashboardPage.logoutFromAdminPortal();
        await loginPage.loginIntoAdminPortal(testData.unlicensedSubPartner, testData.unlicensedSubPass);
        await dashboardPage.goToManageReportsPage();

        await manageReports.openReportTypeList();
        expect(await manageReports.getReportList()).toContainEqual('Select','Rep Sales Activity Report');
        await manageReports.selectRepSalesReport();
        await manageReports.clickDownloadBtn();
        expect(await manageReports.verifyExportReportMsg()).toMatch(/File downloaded successfully!|No data found/);
    });

    test('BL-T246: Licensed sub partner user shall have ability to download the "Advisor sales activity" report.', async ({ loginPage, dashboardPage, manageReports }) => {
        await loginPage.loginIntoAdminPortal(testData.subpartner, testData.subpartnerpass);
        await dashboardPage.goToManageReportsPage();

        await manageReports.openReportTypeList();
        expect(await manageReports.getReportList()).toContainEqual('Select','Advisor Sales Activity Report');
        await manageReports.selectAdvisorSalesReport();
        await manageReports.clickDownloadBtn();
        expect(await manageReports.verifyExportReportMsg()).toMatch(/File downloaded successfully!|No data found/);
    });

    test('BL-T247: Licensed super partner user shall have ability to download the "Blanket Sales and Advisor sales activity" reports.', async ({ loginPage, dashboardPage, manageReports }) => {
        await loginPage.loginIntoAdminPortal(testData.superpartner, testData.superpartnerpass);
        await dashboardPage.goToManageReportsPage();

        await manageReports.openReportTypeList();
        expect(await manageReports.getReportList()).toContainEqual('Select','Advisor Sales Activity Report', 'Blanket Sales Report');
        await manageReports.selectAdvisorSalesReport();
        await manageReports.clickDownloadBtn();
        expect(await manageReports.verifyExportReportMsg()).toMatch(/File downloaded successfully!|No data found/);
        await manageReports.clickDialogCloseBtn();
        await manageReports.openReportTypeList();
        await manageReports.selectBlanketSalesReport();
        await manageReports.clickDownloadBtn();
        expect(await manageReports.verifyExportReportMsg()).toMatch(/File downloaded successfully!|No data found/);
    });

    test('BL-T275: Admin shall have ability to download the abandon applications report.', async ({ loginPage, dashboardPage, manageReports }) => {
        await loginPage.loginIntoAdminPortal(testData.adminuser, testData.adminpass);
        await dashboardPage.goToManageReportsPage();
       
        await manageReports.openReportTypeList();
        await manageReports.selectAbandonReport();
        await manageReports.clickDownloadBtn();
        expect(await manageReports.verifyExportReportMsg()).toMatch(/File downloaded successfully!|No data found/);
    });

});
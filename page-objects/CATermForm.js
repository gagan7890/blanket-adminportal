export class CATermForm {

    constructor(page) {
        this.page = page;
        this.dialogBox = page.getByRole('dialog');
        this.acceptCookiesBtn = page.getByRole('button', {name: ' Allow all cookies '}); 
        this.genderMale = page.getByText('Male', { exact: true });
        this.dateOfBirth = page.getByLabel('MM/DD/YYYY', { exact: true });
        this.heightFeet = page.locator("[name = 'feet']");
        this.heightInches = page.locator("[name = 'inches']");
        this.weight = page.getByLabel('Pounds'); 
        this.dialogContinueBtn = this.dialogBox.getByRole('button', { name: 'Continue' });
        this.firstName = page.getByTestId('firstname');
        this.lastName = page.getByTestId('lastname');
        this.address = page.getByTestId('preApplicationForm').getByLabel('Address', { exact: true });
        this.addressList = page.locator(".address-list");
        this.selectAddress = page.locator(".address-item");
        this.phoneNumber = page.locator("[name = 'phoneNumber']");
        this.annualIncome = page.locator("[name = 'annualIncome']");
        this.saving = page.locator("[name = 'savings']");
        this.mortgageBalance = page.locator("[name = 'mortgageBalance']");
        this.loansAndDebts = page.locator("[name = 'loansAndDebts']");
        this.quoteValue = page.locator('.estimate-subtitle .font-weight-bold');
        this.questionCompanyDeclineOptionNo = page.locator("[name = 'declinedOrRescinded1'] + div.v-input--selection-controls__ripple");
        this.questionRiskOccupationOptionNo = page.locator("[name = 'riskyOccupation1'] + div.v-input--selection-controls__ripple");
        this.questionCriminalOptionNo = page.locator("[name = 'criminalOffences1'] + div.v-input--selection-controls__ripple");
        this.questionExtremeSportsOptionNo = page.locator("[name = 'extremeSports1'] + div.v-input--selection-controls__ripple");
        this.questionMarijuanaUseOptionNo = page.locator("[name = 'marijuanaUse1'] + div.v-input--selection-controls__ripple");
        this.questionMarijuanaUseValue = page.locator("[name = 'frequency']");
        this.drinksValue = page.locator("[name = 'amount']");
        this.questionDrugsUse5YOptionNo = page.locator("[name = 'recreationalDrugsPast5Y1'] + div.v-input--selection-controls__ripple");
        this.questionDrugsUse10YOptionNo = page.locator("[name = 'alcoholUsePast10Y1'] + div.v-input--selection-controls__ripple");
        this.questionOutsideCAOptionNo = page.locator("[name = 'outsideCa1'] + div.v-input--selection-controls__ripple");
        this.questionCancerOptionNo = page.locator("//input[@name='cancer1']/following-sibling::div[1]");
        this.questionHeartAttackOptionNo = page.locator("//input[@name='heart1']/following-sibling::div[1]");
        this.questionFibrosisOptionNo = page.locator("//input[@name='fibrosis1']/following-sibling::div[1]");
        this.questionSleepApneaOptionNo = page.locator("//input[@name='sleepApnea1']/following-sibling::div[1]");
        this.questionSleepApneaAdditionalOptionNo = page.locator("//input[@name='healthConditional1']/following-sibling::div[1]");
        this.questionAIDSHIVOptionNo = page.locator("//input[@name='immunity1']/following-sibling::div[1]");
        this.questionBrainDisorderOptionNo = page.locator("//input[@name='brainDisorder1']/following-sibling::div[1]");
        this.questionMemoryDisorderOptionNo = page.locator("//input[@name='cognitiveImpairment1']/following-sibling::div[1]");
        this.questionRheumatoidArthritisOptionNo = page.locator("//input[@name='musculoskeletal1']/following-sibling::div[1]");
        this.questionSchizophreniaOptionNo = page.locator("//input[@name='schizophrenia1']/following-sibling::div[1]");
        this.questionDepressionOptionNo = page.locator("//input[@name='depression1']/following-sibling::div[1]");
        this.questionAnxietyOptionNo = page.locator("//input[@name='anxiety1']/following-sibling::div[1]");
        this.questionHepatitisOptionNo = page.locator("//input[@name='generalHealth1']/following-sibling::div[1]");
        this.questionMedicalCondition4WOptionNo = page.locator("//input[@name='fourWeekTreatment1']/following-sibling::div[1]");
        this.questionMamogramOptionNo = page.locator("//input[@name='mamograms1']/following-sibling::div[1]");
        this.questionMedicalFollowupsOptionNo = page.locator("//input[@name='followups1']/following-sibling::div[1]");
        this.questionLast3MonthSymptomsOptionNo = page.locator("//input[@name='threeMonthSymptoms1']/following-sibling::div[1]");
        this.question2orMoreParentsDiagnosedOptionNo = page.locator("//input[@name='twoDiagnosed1']/following-sibling::div[1]");
        this.question1orMoreParentsDiagnosedOptionNo = page.locator("//input[@name='oneDiagnosed1']/following-sibling::div[1]");
        this.checkbox1 = page.locator("[name='termCheckbox0'] + div.v-input--selection-controls__ripple");
        this.checkbox2 = page.locator("[name='termCheckbox1'] + div.v-input--selection-controls__ripple");
        this.checkbox3 = page.locator("[name='termCheckbox2'] + div.v-input--selection-controls__ripple");
        this.checkbox4 = page.locator("[name='termCheckbox3'] + div.v-input--selection-controls__ripple");
        this.checkbox5 = page.locator("[name='termCheckbox4'] + div.v-input--selection-controls__ripple");
        this.checkbox6 = page.locator("[name='termCheckbox5'] + div.v-input--selection-controls__ripple");
        this.checkbox7 = page.locator("[name='termCheckbox6'] + div.v-input--selection-controls__ripple");
        this.checkbox8 = page.locator("[name='termCheckbox7'] + div.v-input--selection-controls__ripple");
        this.checkbox9 = page.locator("[name='termCheckbox8'] + div.v-input--selection-controls__ripple");
        this.checkbox10 = page.locator("[name='termCheckbox9'] + div.v-input--selection-controls__ripple");
        this.noBen = page.getByText('Proceed without adding a beneficiary');
        this.openIDType = page.getByLabel('Please select an ID type', { exact: true });
        this.listBox = page.getByRole('listbox');
        this.selectPassport = this.listBox.getByText('Passport', { exact: true });
        this.passportInputField = page.getByLabel('Passport number', { exact: true });
        this.agreeCheckBox = page.locator("//input[@name='payAgree']/following-sibling::div[1]");
        this.acceptAndPayBtn = page.getByRole('button', { name: ' Accept and pay ' }); 
        this.billingCheckBox = page.getByText('Billing Info Same as Mailing Info', { exact: true });
        this.cardName = page.getByLabel('Name on Card', { exact: true });
        this.cardNumber = page.getByLabel('Card Number', { exact: true });
        this.expiryDate = page.getByLabel('Expiration Date (MM/YYYY)', { exact: true });
        this.cvv = page.getByLabel('CVV', { exact: true });
        this.payNowBtn = page.getByRole('button', { name: ' Pay now ' });
        this.thanksMsg = page.locator('.title-subtext');
        this.optionYes = page.getByText('Yes', { exact: true });
        this.optionNo = page.getByText('No', { exact: true });
        this.getQuoteBtn = page.getByRole('button', { name: ' GET QUOTE ' });
        this.continueBtn = page.getByRole('button', { name: 'Continue' });
        this.reviewPageContinueBtn = page.locator('[name="continue3"]');  
        this.agreeBtn = page.getByRole('button', { name: ' I Agree ' });
    }

    async acceptCookies(){
        if(this.page.getByText(' We value your privacy ').isVisible()) {
            await this.acceptCookiesBtn.first().isVisible();
            await this.acceptCookiesBtn.first().click();
        }
    }

    async fillQuotePage(date, feet, inches, weight) {
        await this.genderMale.first().click();
        await this.dateOfBirth.click();
        await this.dateOfBirth.clear();
        await this.dateOfBirth.fill(date);
        await this.heightFeet.click();
        await this.heightFeet.fill(feet);
        await this.heightInches.click();
        await this.heightInches.fill(inches);
        await this.weight.click();
        await this.weight.type(weight.toString());  
        await this.optionYes.first().click();
        await this.optionNo.nth(1).click();
        await this.getQuoteBtn.click();
        await this.continueBtn.click();
    }

    async fillPreApplicationPage(firstname, lastname, houseaddress, phonenumber) {
        if (await this.dialogBox.isVisible()) {
            await this.dialogContinueBtn.click();
        }
        await this.firstName.click();
        await this.firstName.fill(firstname);
        await this.lastName.click();
        await this.lastName.fill(lastname);
        await this.address.pressSequentially(houseaddress);
        await this.addressList.waitFor();
        await this.selectAddress.first().click();
        await this.phoneNumber.click();
        await this.phoneNumber.fill(phonenumber);
        await this.optionNo.nth(2).click();
        await this.optionNo.nth(3).click();
        await this.optionNo.nth(4).click();
        await this.continueBtn.click();
    }

    async fillNeedsAssessmentPage(income) {
        await this.annualIncome.click();
        await this.annualIncome.fill(income);
        await this.saving.click();
        await this.continueBtn.click();
    }

    async fillConfirmPaymentPage() {
        await this.quoteValue.waitFor();
        await this.continueBtn.click();
    }

    async fillLifestyleQuestionsPage(drinksvalue) {
        await this.page.waitForLoadState('domcontentloaded');
        await this.questionCompanyDeclineOptionNo.click();
        await this.questionRiskOccupationOptionNo.click();
        await this.questionCriminalOptionNo.click();
        await this.questionExtremeSportsOptionNo.click();
        await this.questionMarijuanaUseOptionNo.click();
        await this.drinksValue.click();
        await this.drinksValue.fill(drinksvalue);
        await this.questionDrugsUse5YOptionNo.click();
        await this.questionDrugsUse10YOptionNo.click();
        await this.questionOutsideCAOptionNo.click();
        await this.continueBtn.click();
    }

    async fillMedicalQuestionsPage() {
        await this.questionCancerOptionNo.click();
        await this.questionHeartAttackOptionNo.click();
        await this.questionFibrosisOptionNo.click();
        await this.questionSleepApneaOptionNo.click();
        await this.questionAIDSHIVOptionNo.click();
        await this.questionBrainDisorderOptionNo.click();
        await this.questionMemoryDisorderOptionNo.click();
        await this.questionRheumatoidArthritisOptionNo.click();
        await this.questionSchizophreniaOptionNo.click();
        await this.questionDepressionOptionNo.click();
        await this.questionAnxietyOptionNo.click();
        await this.continueBtn.click();
        await this.questionHepatitisOptionNo.click();
        await this.questionMedicalCondition4WOptionNo.click();
        await this.questionMamogramOptionNo.click();
        await this.questionMedicalFollowupsOptionNo.click();
        await this.questionLast3MonthSymptomsOptionNo.click();
        await this.question2orMoreParentsDiagnosedOptionNo.click();
        await this.question1orMoreParentsDiagnosedOptionNo.click();
        await this.continueBtn.click();
    }

    async fillReviewAnswersPage() {
        await this.continueBtn.click();
    }

    async fillPersonalStatementPage() {
        await this.checkbox1.click();
        await this.checkbox2.click();
        await this.checkbox3.click();
        await this.checkbox4.click();
        await this.checkbox5.click();
        await this.checkbox6.click();
        await this.checkbox7.click();
        await this.checkbox8.click();
        await this.checkbox9.click();
        if (await this.checkbox10.isVisible()) {
            await this.checkbox10.click();
        }
        await this.agreeBtn.click();
    }

    async fillBeneficiaryPage() {
        await this.noBen.click();
        await this.continueBtn.isEnabled();
        await this.continueBtn.click();
    }

    async fillConfirmIdentityPage(passportno) {
        await this.openIDType.click();
        await this.selectPassport.click();
        await this.passportInputField.fill(passportno);
        await this.agreeCheckBox.click();
        await this.acceptAndPayBtn.click();
    }

    async fillPaymentPage(cardname, cardnumber, expirydate, cvv) {
        await this.billingCheckBox.click();
        await this.cardName.click();
        await this.cardName.fill(cardname);
        await this.cardNumber.click();
        await this.cardNumber.fill(cardnumber);
        await this.expiryDate.click();
        await this.expiryDate.fill(expirydate);
        await this.cvv.click();
        await this.cvv.fill(cvv);
        await this.payNowBtn.isVisible();  
        await this.payNowBtn.click();
    }

    async getThanksMsg() {
        await this.thanksMsg.isVisible();
        return (await this.thanksMsg.textContent()).trim();
    }

}
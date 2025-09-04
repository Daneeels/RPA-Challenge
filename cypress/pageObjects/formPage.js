class Form {
    firstNameInput = "input[ng-reflect-name='labelFirstName']";
    lastNameInput = "input[ng-reflect-name='labelLastName']";
    compNameInput = "input[ng-reflect-name='labelCompanyName']";
    roleInCompInput = "input[ng-reflect-name='labelRole']";
    addressInput = "input[ng-reflect-name='labelAddress']";
    emailInput = "input[ng-reflect-name='labelEmail']";
    phoneNumInput = "input[ng-reflect-name='labelPhone']";
    submitBtn = "input[type='submit']";

    filePath = 'cypress/fixtures/challenge.xlsx';

    autoFill(){
        
        cy.readExcelFile(this.filePath).then((excelData) => {
            excelData.forEach((row) => {
                const firstName = row['First Name'];
                const lastName = row['Last Name'];
                const compName = row['Company Name'];
                const roleInComp = row['Role in Company'];
                const address = row['Address'];
                const email = row['Email'];
                const phoneNum = row['Phone Number'];

                cy.get(this.firstNameInput).type(firstName);
                cy.get(this.lastNameInput).type(lastName);
                cy.get(this.compNameInput).type(compName);
                cy.get(this.roleInCompInput).type(roleInComp);
                cy.get(this.addressInput).type(address);
                cy.get(this.emailInput).type(email);
                cy.get(this.phoneNumInput).type(phoneNum);
                cy.get(this.submitBtn).click();
            });
        });
        


    }
}

export default Form;
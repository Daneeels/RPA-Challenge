import Form from "../pageObjects/formPage";

describe('template spec', () => {

  //Tanpa POM
  /*
  it('Input Form Without POM', () => {
    const filePath = 'cypress/fixtures/challenge.xlsx';

    const url = "https://rpachallenge.com/";
    cy.visit(url);
    cy.get(".btn-large").click();

    cy.readExcelFile(filePath).then((excelData) => {

      excelData.forEach((row) => {
        const firstName = row['First Name'];
        const lastName = row['Last Name'];
        const compName = row['Company Name'];
        const roleInComp = row['Role in Company'];
        const address = row['Address'];
        const email = row['Email'];
        const phoneNum = row['Phone Number'];

        cy.get("input[ng-reflect-name='labelFirstName']").type(firstName);
        cy.get("input[ng-reflect-name='labelLastName']").type(lastName);
        cy.get("input[ng-reflect-name='labelCompanyName']").type(compName);
        cy.get("input[ng-reflect-name='labelRole']").type(roleInComp);
        cy.get("input[ng-reflect-name='labelAddress']").type(address);
        cy.get("input[ng-reflect-name='labelEmail']").type(email);
        cy.get("input[ng-reflect-name='labelPhone']").type(phoneNum);
        cy.get("input[type='submit']").click();
      });

    });
  });*/

  //Dengan POM
  const forms = new Form();
  it.only('Input Form With POM', () => {

    const url = "https://rpachallenge.com/";
    cy.visit(url);
    cy.get(".btn-large").click();

    forms.autoFill();
  });
})
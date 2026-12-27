import { Given,When,Then,setDefaultTimeout } from "@cucumber/cucumber";


Given('user is navigated to the Ecommerce website', {timeout:5000},async function () {
    this.loginPage=this.pagemanager.getLoginPage()
    await this.loginPage.navigatePage()
  
});

When('login with valid {string} and invalid {string}',{timeout:5000}, async function (validUsername, invalidPassword) {
    await this.loginPage.validateWrongPassword(validUsername, invalidPassword)
  
});
Then('verify invalid password error message is displayed',{timeout:5000}, async function () {
  console.log("Invalid Password entered")
});
When('login with invalid {string} and valid {string}',{timeout:5000}, async function (invalidUsername, validPassword) {
    await this.loginPage.validateWrongUsername(invalidUsername, validPassword)
  
});
Then('verify invalid username error message is displayed',{timeout:5000}, async function () {
  console.log("Invalid Username entered")
});
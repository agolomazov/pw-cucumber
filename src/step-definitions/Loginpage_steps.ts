import { Given, Then, When } from '@cucumber/cucumber';
import { CucumberWorld } from '../world/CucumberWord';

Given('Я захожу на страницу авторизации', async function (this: CucumberWorld) {
  await this.loginPage.openPage();
});

When('Я ввожу в форму Имя пользователя {string}', async function (this: CucumberWorld, userName: string) {
  await this.loginPage.fillLogin(userName);
});

When('Я ввожу в форму Пароль {string}', async function (this: CucumberWorld, password: string) {
  await this.loginPage.fillPassword(password);
});

When('Я нажимаю на кнопку логина в форме', async function(this: CucumberWorld) {
  await this.loginPage.clickSubmitButton();
});

Then('Я должен буду увидеть alert с текстом {string}', async function (this: CucumberWorld, message: string) {
  await this.loginPage.checkAlertText(message);
});
import { Given, Then, When } from '@cucumber/cucumber';
import { Faker, ru } from '@faker-js/faker';
import { expect } from '@playwright/test';
import { pageFixture } from '../hooks/browserContextFixture';
import { CucumberWorld } from '../world/CucumberWord';

const faker = new Faker({ locale: [ru] });

Given('Я открываю страницу Свяжитесь С Нами', async function (this: CucumberWorld) {
  await this.contactUsPage.navigate('https://webdriveruniversity.com/Contact-Us/contactus.html');
});

When('Я заполняю поле Имя', async function (this: CucumberWorld) {
  await this.contactUsPage.fillFirstName('Joe');
});

When('Я заполняю поле Фамилия', async function(this: CucumberWorld) {
  await this.contactUsPage.fillLastName('Ronaldo');
});

When('Я заполняю email адрес', async function (this: CucumberWorld) {
  await this.contactUsPage.fillEmailAddress('example@test.com');
});

When('Я добавляю комментарий', async function (this: CucumberWorld) {
  await this.contactUsPage.fillComment('Simple test comment');
});

When('Я жму по кнопке отправки формы контактов', async function (this: CucumberWorld) {
  await this.contactUsPage.clickOnSubmit();
});

// Add specific scenarios with cucumber expression

When('Я заполняю поле Имя значением {string}', async function (this: CucumberWorld, firstName: string) {
  await this.contactUsPage.fillFirstName(firstName);
});

When('Я заполняю поле Фамилия значением {string}', async function (this: CucumberWorld, lastName: string) {
  await this.contactUsPage.fillLastName(lastName);
});

When('Я указываю контактный email как {string}', async function (this: CucumberWorld, email: string) {
  await this.contactUsPage.fillEmailAddress(email);
});

When('Для комментария я указываю {string} и число {int}', async function (this: CucumberWorld, word: string, num: number) {
  const commentText= `${word} ${num}`;
  await this.contactUsPage.fillComment(commentText);
});

// Random steps
When('Я заполняю случайным значением поле Имя', async function(this: CucumberWorld) {
  const firstName = faker.person.firstName();
  await this.contactUsPage.fillFirstName(firstName);
  this.setFirstName(firstName);
});

When('Я заполняю случайным значением поле Фамилия', async function (this: CucumberWorld) {
  const lastName = faker.person.lastName();
  await this.contactUsPage.fillLastName(lastName);
  this.setLastName(lastName);
});

When('Я ввожу случайный комментарий', async function (this: CucumberWorld) {
  const commentText = `Please could your contact me?\n Thanks ${this.getFirstName()} ${this.getLastName()} ${this.getEmailAddress()}`;
  await this.contactUsPage.fillComment(commentText);
});

When('Я указываю контактный email случайным значением', async function (this: CucumberWorld) {
  const email = faker.internet.email({
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
  });

  await this.contactUsPage.fillEmailAddress(email);
  this.setEmailAddress(email);
});

When('Я ввожу в поле Имя {string} и в поле Фамилия {string}', async function (this: CucumberWorld, firstName: string, lastName: string) {
  await this.contactUsPage.fillFirstName(firstName);
  await this.contactUsPage.fillLastName(lastName);
});

When('Я ввожу в поле Email {string} и указываю комментарий {string}', async (email: string, comment: string) => {
  await pageFixture.page.getByPlaceholder('Email Address').fill(email);
  await pageFixture.page.getByPlaceholder('Comments').fill(comment);
});

Then('Я должен увидеть сообщение об успешной отправке контактной формы', async function(this: CucumberWorld) {
  const text = await this.contactUsPage.getSuccessfulMessage();
  expect(text).toBe("Thank You for your Message!");
});

Then('Я должен увидеть сообщение об ошибке при отправке контактной формы', async function(this: CucumberWorld) {
  const bodyText = await this.contactUsPage.getErrorMessage();
  expect(bodyText).toMatch(/Error/);
});

Then('Я должен увидеть сообщение с текстом {string}', async function (this: CucumberWorld, message: string) {
  const headerText = await this.contactUsPage.getHeaderText(message);
  expect(headerText).toContain(message);
});
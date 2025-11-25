import { Then, When, world } from '@cucumber/cucumber';
import { pageFixture } from './hooks/browserContextFixture';
import { expect } from '@playwright/test';
import { Faker, ru } from '@faker-js/faker';
import logger from '../logger/logger';

const faker = new Faker({ locale: [ru] });

When('Я заполняю поле Имя', async () => {
  logger.info(`Base URL stored in Cucumber World : ${world.getURL()}`);
  await pageFixture.page.getByPlaceholder('First Name').fill('Joe');
});

When('Я заполняю поле Фамилия', async () => {
  await pageFixture.page.getByPlaceholder('Last Name').fill('Ronaldo');
});

When('Я заполняю email адрес', async () => {
  await pageFixture.page.getByPlaceholder('Email Address').fill('example@test.com');
});

When('Я добавляю комментарий', async () => {
  await pageFixture.page.getByPlaceholder('Comments').fill('Simple test comment');
});

When('Я жму по кнопке отправки формы контактов', async () => {
  await pageFixture.page.getByRole('button', { name: 'SUBMIT' }).click();
});

// Add specific scenarios with cucumber expression

When('Я заполняю поле Имя значением {string}', async (firstName: string) => {
  await pageFixture.page.getByPlaceholder('First Name').fill(firstName);
});

 When('Я заполняю поле Фамилия значением {string}', async (lastName: string) => {
  await pageFixture.page.getByPlaceholder('Last Name').fill(lastName);
});

When('Я указываю контактный email как {string}', async (email: string) => {
  await pageFixture.page.getByPlaceholder('Email Address').fill(email);
});

When('Для комментария я указываю {string} и число {int}', async (word: string, num: number) => {
  await pageFixture.page.getByPlaceholder('Comments').fill(`${word} ${num}`);
});

// Random steps
When('Я заполняю случайным значением поле Имя', async () => {
  const firstName = faker.person.firstName();
  await pageFixture.page.getByPlaceholder('First Name').fill(firstName);
  world.setFirstName(firstName);
});

When('Я заполняю случайным значением поле Фамилия', async () => {
  const lastName = faker.person.lastName();
  await pageFixture.page.getByPlaceholder('Last Name').fill(lastName);
  world.setLastName(lastName);
});

When('Я ввожу случайный комментарий', async () => {
  const commentText = `Please could your contact me?\n Thanks ${world.getFirstName()} ${world.getLastName()} ${world.getEmailAddress()}`;
  await pageFixture.page.getByPlaceholder('Comments').fill(commentText);
});

When('Я указываю контактный email случайным значением', async () => {
  const email = faker.internet.email({
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
  });
  await pageFixture.page.getByPlaceholder('Email Address').fill(email);
  world.setEmailAddress(email);
});

When('Я ввожу в поле Имя {string} и в поле Фамилия {string}', async (firstName: string, lastName: string) => {
  await pageFixture.page.getByPlaceholder('First Name').fill(firstName);
  await pageFixture.page.getByPlaceholder('Last Name').fill(lastName);
});

When('Я ввожу в поле Email {string} и указываю комментарий {string}', async (email: string, comment: string) => {
  await pageFixture.page.getByPlaceholder('Email Address').fill(email);
  await pageFixture.page.getByPlaceholder('Comments').fill(comment);
});

Then('Я должен увидеть сообщение об успешной отправке контактной формы', async () => {
  await pageFixture.page.waitForSelector('#contact_reply h1', { timeout: 1_000 });

  const text = await pageFixture.page.innerText('#contact_reply h1');

  expect(text).toBe("Thank You for your Message!");
});

Then('Я должен увидеть сообщение об ошибке при отправке контактной формы', async () => {
  await pageFixture.page.waitForSelector("body");
  const bodyElement = pageFixture.page.locator("body");

  const bodyText = await bodyElement.textContent();

  expect(bodyText).toMatch(/Error/);
});

Then('Я должен увидеть сообщение с текстом {string}', async (message: string) => {
  await pageFixture.page.waitForSelector('//h1 | //body', { state: 'visible' });

  const elements = await pageFixture.page.locator("//h1 | //body").elementHandles();
  let foundElementText = '';

  for (let element of elements) {
    let text = await element.innerText();

    if (text.includes(message)) {
      foundElementText = text;
      break;
    }
  }

  expect(foundElementText).toContain(message);
});
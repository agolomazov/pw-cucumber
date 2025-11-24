import { Then, When, Given } from '@cucumber/cucumber';
import { pageFixture } from './hooks/browserContextFixture';
import { expect } from '@playwright/test';

Given('Я захожу на страницу авторизации', async () => {
  await pageFixture.page.goto('https://webdriveruniversity.com/Login-Portal/index.html');
});

When('Я ввожу в форму Имя пользователя {string}', async (userName: string) => {
  await pageFixture.page.getByPlaceholder('Username').fill(userName);
});

When('Я ввожу в форму Пароль {string}', async (password: string) => {
  await pageFixture.page.getByPlaceholder('Password').fill(password);
});

When('Я нажимаю на кнопку логина в форме', async () => {
  await pageFixture.page.getByRole('button', { name: 'Login' }).click();
});

Then('Я должен буду увидеть alert с текстом {string}', function (message: string) {
  pageFixture.page.on('dialog', async (dialog) => {
    expect(dialog.message()).toEqual(message);
    await dialog.accept();
  })
});
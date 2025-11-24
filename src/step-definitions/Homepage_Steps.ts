import { Given, When } from '@cucumber/cucumber';
import { pageFixture } from './hooks/browserContextFixture';

const url = "https://webdriveruniversity.com";

Given('Я открываю главную страницу сайта', async () => {
  // Access URL
  await pageFixture.page.goto(url);
});

When('Я жму по ссылке Contact Us', async () => {
  const contactUsLink = pageFixture.page.getByRole('link', { name: 'CONTACT US Contact Us Form' });

  await contactUsLink.click();
});

When('Я жму по ссылке Login Portal', async () => {
  await pageFixture.page.getByRole('link', { name: 'LOGIN PORTAL Login Portal Are' }).click();
});
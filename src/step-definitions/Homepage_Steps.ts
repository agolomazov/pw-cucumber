import { Given, When, world } from '@cucumber/cucumber';
import { pageFixture } from './hooks/browserContextFixture';
import logger from '../logger/logger';

const url = "https://webdriveruniversity.com";

Given('Я открываю главную страницу сайта', async () => {
  // Access URL
  try {
    await pageFixture.page.goto(url);
    logger.info('Accessing URL:' + url);
    world.setUrl(url)
  } catch (error) {
    if (error instanceof Error) {
      logger.error('An error has occurred:' + error.message)
    }
  }
});

When('Я жму по ссылке Contact Us', async () => {
  const contactUsLink = pageFixture.page.getByRole('link', { name: 'CONTACT US Contact Us Form' });

  await contactUsLink.click();
});

When('Я жму по ссылке Login Portal', async () => {
  await pageFixture.page.getByRole('link', { name: 'LOGIN PORTAL Login Portal Are' }).click();
});
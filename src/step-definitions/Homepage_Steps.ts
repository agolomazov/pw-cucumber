import { Given, When } from '@cucumber/cucumber';
import logger from '../logger/logger';
import { CucumberWorld } from './world/CucumberWord';

const url = "https://webdriveruniversity.com";

Given('Я открываю главную страницу сайта', async function (this: CucumberWorld) {
  // Access URL
  try {
    this.basePage.navigate(url);
    logger.info('Accessing URL:' + url);
    this.setUrl(url)
  } catch (error) {
    if (error instanceof Error) {
      logger.error('An error has occurred:' + error.message)
    }
  }
});

When('Я жму по ссылке Contact Us', async function (this: CucumberWorld) {
  await this.basePage.waitAndClickByRole('link', 'CONTACT US Contact Us Form');
});

When('Я жму по ссылке Login Portal', async function (this: CucumberWorld) {
  await this.basePage.waitAndClickByRole('link', 'LOGIN PORTAL Login Portal Are');
});
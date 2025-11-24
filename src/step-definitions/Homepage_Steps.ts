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

When('Я переключаюсь в браузере на вновь открытый таб', async () => {
  await pageFixture.context.waitForEvent('page');

  // Retrieve all current open pages (tabs)
  const allPages = pageFixture.context.pages();

  // Assign the most recent tab to pageFixture.page
  pageFixture.page = allPages[allPages.length - 1];

  // Bring the newly assigned tab to the front (Make it active)
  await pageFixture.page.bringToFront();

  // Ensure the newly assigned tab is also fully maximized
  await pageFixture.page.setViewportSize({ width: 1920, height: 1080 })
});
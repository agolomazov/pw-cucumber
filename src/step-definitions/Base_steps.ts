import { When } from '@cucumber/cucumber';
import { pageFixture } from './hooks/browserContextFixture';

// load env variables from .env file
import { config as loadEnv } from 'dotenv';
const env = loadEnv({ path: './env/.env' });

// Create a configuration object for ease access to env variables
type Config = {
  width: number;
  height: number;
};

const config: Config = {
  width: parseInt(env.parsed?.BROWSER_WIDTH || '1920'),
  height: parseInt(env.parsed?.BROWSER_HEIGHT || '1080'),
};


When('Я переключаюсь в браузере на вновь открытый таб', async () => {
  await pageFixture.context.waitForEvent('page');

  // Retrieve all current open pages (tabs)
  const allPages = pageFixture.context.pages();

  // Assign the most recent tab to pageFixture.page
  pageFixture.page = allPages[allPages.length - 1];

  // Bring the newly assigned tab to the front (Make it active)
  await pageFixture.page.bringToFront();

  // Ensure the newly assigned tab is also fully maximized
  await pageFixture.page.setViewportSize({ width: config.width, height: config.height })
});

When('Я ожидаю {int} секунды', async (seconds: number) => {
  await pageFixture.page.waitForTimeout(seconds * 1_000);
});
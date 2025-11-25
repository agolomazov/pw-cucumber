import { After, AfterAll, Before, BeforeAll, Status } from '@cucumber/cucumber';
import { Browser, BrowserType, chromium, firefox, webkit } from '@playwright/test';
import { pageFixture } from './browserContextFixture';
import { setGlobalSettings } from '../utils/playwright-timeout';
import { PageManager } from '../pom/PageManager';

// load env variables from .env file
import { config as loadEnv } from 'dotenv';
import logger from '../logger/logger';
const env = loadEnv({ path: './env/.env' });

// Create a configuration object for ease access to env variables
type BrowserAvailable = 'chromium' | 'firefox' | 'webkit';
type Config = {
  headless: boolean;
  browser: BrowserAvailable;
  width: number;
  height: number;
}

const config: Config = {
  headless: env.parsed?.HEADLESS === 'true',
  browser: (env.parsed?.UI_AUTOMATION_BROWSER || 'chromium') as BrowserAvailable,
  width: parseInt(env.parsed?.BROWSER_WIDTH || '1920'),
  height: parseInt(env.parsed?.BROWSER_HEIGHT || '1080'),
};

const browsers: Record<BrowserAvailable, BrowserType>  = {
  'chromium': chromium,
  'firefox': firefox,
  'webkit': webkit
};

let browserInstance: Browser | null = null;

async function initializeBrowserContext(selectedBrowser: BrowserAvailable): Promise<Browser> {
  const launchBrowser = browsers[selectedBrowser];

  if (!launchBrowser) {
    throw new Error(`Invalid browser selected: ${selectedBrowser}`);
  }

  return await launchBrowser.launch({
    headless: config.headless,
  })
}

async function initializePage(): Promise<void> {
  if (!browserInstance) {
    throw new Error('Browser instance is null');
  }

  pageFixture.context = await browserInstance.newContext({
    ignoreHTTPSErrors: true,
  });

  pageFixture.page = await pageFixture.context.newPage();
  setGlobalSettings(pageFixture.page);
  pageFixture.page.setViewportSize({
    width: config.width,
    height: config.height,
  });
}

BeforeAll(async function() {
  console.log("\nExecuting test suite...");
});

AfterAll(async function () {
  console.log("\nFinished execution of test suite!");
});

Before(async function (this) {
  try {
    browserInstance = await initializeBrowserContext(config.browser);
    console.log(`Browser context initialized for: ${config.browser}`);

    await initializePage();
    this.pageManager = new PageManager(logger);
    this.basePage = this.pageManager.createBasePage();
    this.homePage = this.pageManager.createHomePage();
    this.contactUsPage = this.pageManager.createContactUsPage();
    this.loginPage = this.pageManager.createLoginPage();
  } catch (error) {
    console.error('Browser context initialization failed:', error);
  }
});

After(async function({ pickle, result }) {
  if (result?.status === Status.FAILED) {
    if (pageFixture.page) {
      const screenshotPath = `./reports/screenshots/${pickle.name}-${Date.now()}.png`;
      const image = await pageFixture.page.screenshot({
        path: screenshotPath,
        type: 'png',
      });

      this.attach(image, 'image/png');
    } else {
      console.log('pageFixture.page is undefined');
    }
  }

  if (browserInstance) {
    await pageFixture.page.close();
    await browserInstance.close();
  }
})
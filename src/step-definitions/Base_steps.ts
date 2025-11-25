import { When } from '@cucumber/cucumber';
import { pageFixture } from '../hooks/browserContextFixture';
import { CucumberWorld } from '../world/CucumberWord';

When('Я переключаюсь в браузере на вновь открытый таб', async function (this: CucumberWorld) {
  await this.basePage.switchToNewTab();
});

When('Я ожидаю {int} секунды', async (seconds: number) => {
  await pageFixture.page.waitForTimeout(seconds * 1_000);
});
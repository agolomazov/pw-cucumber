import { When } from '@cucumber/cucumber';
import { CucumberWorld } from '../world/CucumberWord';

When('Я переключаюсь в браузере на вновь открытый таб', async function (this: CucumberWorld) {
  await this.basePage.switchToNewTab();
});

When('Я ожидаю {int} секунды', async function (this: CucumberWorld, seconds: number) {
  await this.basePage.page.waitForTimeout(seconds * 1_000);
});
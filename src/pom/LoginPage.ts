import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  async openPage(): Promise<void> {
    this.page.goto('https://webdriveruniversity.com/Login-Portal/index.html');
  }

  async fillLogin(login: string): Promise<void> {
    await this.page.getByPlaceholder('Username').fill(login);
  }

  async fillPassword(password: string): Promise<void> {
    await this.page.getByPlaceholder('Password').fill(password);
  }

  async clickSubmitButton(): Promise<void> {
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  async checkAlertText(message: string): Promise<void> {
    this.page.on('dialog', async (dialog) => {
      expect(dialog.message()).toEqual(message);
      await dialog.accept();
    });
  }
}
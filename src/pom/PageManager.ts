import { Page } from "@playwright/test";
import { pageFixture } from "../hooks/browserContextFixture";
import { BasePage } from "./BasePage";
import { HomePage } from "./HomePage";
import { ContactUsPage } from "./ContactUsPage";
import { LoginPage } from "./LoginPage";
import { Logger } from "../logger/logger";

export class PageManager {
  private logger: Logger;

  constructor(logger: Logger) {
    this.logger = logger;
  }

  get page(): Page {
    return pageFixture.page;
  }

  get log(): Logger {
    return this.logger;
  }

  createBasePage(): BasePage {
    return new BasePage();
  }

  createHomePage(): HomePage {
    return new HomePage();
  }

  createContactUsPage(): ContactUsPage {
    return new ContactUsPage();
  }

  createLoginPage(): LoginPage {
    return new LoginPage();
  }
}
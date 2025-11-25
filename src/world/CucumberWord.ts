import { IWorldOptions, World, setWorldConstructor } from '@cucumber/cucumber';
import { PageManager } from '../pom/PageManager';
import { BasePage } from '../pom/BasePage';
import { HomePage } from '../pom/HomePage';
import { ContactUsPage } from '../pom/ContactUsPage';
import { LoginPage } from '../pom/LoginPage';
import logger from '../logger/logger';

export class CucumberWorld extends World {
  public pageManager: PageManager;
  public basePage: BasePage;
  public homePage: HomePage;
  public contactUsPage: ContactUsPage;
  public loginPage: LoginPage;

  private url?: string;
  private firstName?: string;
  private lastName?: string;
  private emailAddress?: string;

  constructor({
    attach,
    log,
    parameters,
    link,
  }: IWorldOptions) {
    super({ attach, log, parameters, link });

    this.pageManager = new PageManager(logger);
    this.basePage = this.pageManager.createBasePage();
    this.homePage = this.pageManager.createHomePage();
    this.contactUsPage = this.pageManager.createContactUsPage();
    this.loginPage = this.pageManager.createLoginPage();
  }

  setUrl(url: string)  {
    this.url = url;
  }

  setFirstName(firstName: string) {
    this.firstName = firstName;
  }

  setLastName(lastName: string) {
    this.lastName = lastName;
  }

  setEmailAddress(email: string) {
    this.emailAddress = email;
  }

  getURL() {
    return this.url;
  }

  getFirstName() {
    return this.firstName;
  }

  getLastName() {
    return this.lastName;
  }

  getEmailAddress() {
    return this.emailAddress;
  }
}

// Tell Cucumber World to use our Custom World
setWorldConstructor(CucumberWorld);
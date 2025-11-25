import { World, setWorldConstructor } from '@cucumber/cucumber';

export class CucumberWord extends World {
  private url?: string;

  private firstName?: string;
  private lastName?: string;
  private emailAddress?: string;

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
setWorldConstructor(CucumberWord);
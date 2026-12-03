import {By} from 'selenium-webdriver';
import {Base} from '../Base.js';


class SignUp extends Base{
    constructor(){
      super();

            // locator
            this.registerLink = By.xpath("//a[@href='/register']");
            this.Gender = By.name("Gender");
            this.FirstName = By.id("FirstName");
            this.LastName = By.xpath("//input[@data-val-required='Last name is required.']")
            this.Email = By.id("Email");
            this.Password = By.id("Password");
            this.ConfirmPassword = By.id("ConfirmPassword");
            this.registerBtn = By.id("register-button")
    }

    async registerShop(){
      await this.waitForElement(this.registerLink);
      await this.driver.findElement(this.registerLink).click();
    }

    async enterGender(){
      await this.waitForElement(this.Gender);
      await this.driver.findElement(this.Gender).click();
    }

    async enterFirstName(){
       await this.driver.findElement(this.FirstName).sendKeys("Mehedi");
    }

    async enterLastName(){
       await this.driver.findElement(this.LastName).sendKeys("Hasan");
    }

    async enterEmail(){
      await this.driver.findElement(this.Email).sendKeys("batch22@gmail.com");
    }

    async enterPassword(){
      await this.driver.findElement(this.Password).sendKeys("batch22");
    }
    async enterConfirmPassword(){
       await this.driver.findElement(this.ConfirmPassword).sendKeys("batch22");
    }

    async enterSubmitBtn(){
       await this.driver.findElement(this.registerBtn).click();
    }
}

export {SignUp};

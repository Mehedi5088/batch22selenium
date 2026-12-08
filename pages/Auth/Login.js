import {By, Select} from 'selenium-webdriver';
import {Base} from '../Base.js';


class Login extends Base{
    constructor(){
      super();

            // login related locator
            this.loginLink = By.xpath("//a[@href='/login']");
            this.Email = By.id("Email");
            this.Password = By.id("Password");
            this.RememberMe = By.id("RememberMe");
            this.loginBtn = By.xpath("//input[@value='Log in']");
            // product related locator
            this.booksBtn = By.xpath("//a[@href='/books']");
            this.shortBy = By.id("products-orderby");
            this.pageSize = By.id("products-pagesize");
            // this.search = By.id("small-searchterms");
            this.search = By.xpath("//input[@value='Search store']");
            this.searchBtn = By.xpath("//input[@value='Search']");

    }
    async clickLogin(){
      await this.waitForElement(this.loginLink);
      await this.driver.findElement(this.loginLink).click();
    }
  
    async enterEmail(){
      await this.driver.findElement(this.Email).sendKeys("batch22hfghgfghfgh2@gmail.com");
    }

    async enterPassword(){
      await this.driver.findElement(this.Password).sendKeys("batch22");
    }

    async checkMe(){
      await this.driver.findElement(this.RememberMe).click();
    }

    async clickSubmitBtn(){
       await this.driver.findElement(this.loginBtn).click();
    }

    async clickBooksBtn(){
       await this.driver.findElement(this.booksBtn).click();
    }

    async searchProduct(){
      await this.driver.findElement(this.search).sendKeys("Computing");
    }

    async clickSearchBtn(){
      await this.driver.findElement(this.searchBtn).click();
    }

    async selectSpecificProduct(){
      let book = await this.driver.findElement(this.shortBy);
      let option = new Select(book);
          option.selectByIndex(3);
    }

    async selectpageSize(){
      let pages = await this.driver.findElement(this.pageSize);
      let pg = new Select(pages);
          pg.selectByIndex(2);
    }

  
}

export {Login};

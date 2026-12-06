import {By, Select} from 'selenium-webdriver';
import {Base} from '../Base.js';

class Login extends Base{

    constructor(){
      super();


        // Login related locator
      this.loginLink = By.xpath("//a[@href = '/login']");
      this.Email = By.id("Email");
      this.Password = By.id("Password");
      this.rememberMe = By.id("RememberMe");
      this.ConfirmPassword = By.id("ConfirmPassword");
      this.loginBtn = By.xpath("//input[@value='Log in']");

       // Product related locator
      this.booksBtn = By.xpath("//a[@href ='/books']");
      this.sortBy = By.id("products-orderby");
      this.pageSize = By.id("products-pagesize");

    }
    async clickLoginLink(){
         await this.waitForElement(this.loginLink);
         await this.driver.findElement(this.loginLink).click();
    }

    async email(){
        await this.driver.findElement(this.Email).sendKeys("ostat@gmail.com");
    }
    async password(){
        await this.driver.findElement(this.Password).sendKeys("ostat22");
    }
   
    async remember(){
        await this.driver.findElement(this.rememberMe).click();
    }
   
    async enterLoginBtn(){
       await this.driver.findElement(this.loginBtn).click();
    }
    async enterBooksBtn(){
    await this.waitForElement(this.booksBtn);
    await this.driver.findElement(this.booksBtn).click();;
 
}

    //drop down
    async enterSortByBook(){
       let book = await this.driver.findElement(this.sortBy);
       let option = new Select(book);
          await option.selectByIndex(1);
    }
    async enterPageSize(){
       await this.waitForElement(this.booksBtn);
       let page = await this.driver.findElement(this.pageSize);
       let pg = new Select(page);
           await pg.selectByIndex(2);
    }
  
}

    


export {Login};


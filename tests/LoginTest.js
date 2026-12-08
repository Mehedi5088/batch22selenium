import {Login} from '../pages/Auth/Login.js'

describe('Demo Webshop Login Test', function() {

    it('should login successfully with valid credentials', async function() {
       const reg = new Login();
      await reg.browserOpen();
      await reg.slow(2000);
      await reg.clickLogin();
      await reg.slow(2000);
      await reg.enterEmail();
      await reg.enterPassword();
      await reg.slow(2000);
      await reg.clickSubmitBtn();
      // await reg.clickBooksBtn()
      // await reg.selectSpecificProduct();
      // await reg.selectpageSize();
      await reg.searchProduct();
      await reg.clickSearchBtn();
      await reg.slow(8000);
   // await reg.browserClose();
    });

});
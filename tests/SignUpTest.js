import {SignUp} from '../pages/Auth/SignUp.js'

describe('SignUp Test', async () => {
   it('SignUp Test', async () => {
         const reg = new SignUp();
         await reg.browserOpen();
         await reg.registerShop();
      //    await reg.slow(4000);
         await reg.enterGender();
         await reg.enterFirstName();
         await reg.enterLastName();
         await reg.enterEmail();
         await reg.enterPassword();
      //    await reg.slow(2000);
         await reg.enterConfirmPassword();
      //    await reg.slow(3000);
         await reg.enterSubmitBtn();
         await reg.browserClose();
   });
});
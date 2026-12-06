import {Login} from '../pages/Auth/Login.js';


const register = new Login();

await register.browserOpen();
await register.clickLoginLink();
await register.email();
await register.password();
//await register.slow(4000);
await register.remember();
await register.enterLoginBtn();
await register. enterBooksBtn();
// await register.slow(4000);
// await register.enterSortByBook();
// await register.enterPageSize();
await register.searchProduct();
await register.clickSearchBar();
await register.slow(7000);
await register.browserClosed();
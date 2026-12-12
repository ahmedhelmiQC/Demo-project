import{test} from "@playwright/test";
import { LoginPage} from "./LoginPage";
import { ShopPage} from "./ShopPage";
import products from "./products.json"

test.use({
    launchOptions: {slowMo: 1200},
});


test("user logged in and add products to card", async({page})=>{
    const loginpage = new LoginPage(page);
    const shoppage = new ShopPage(page);

    await loginpage.open();
    await loginpage.fillForm();
    await loginpage.openShopPage();

     for(const productname of products){
    await shoppage.addProduct(productname);
    await shoppage.checkCart();
     }


})

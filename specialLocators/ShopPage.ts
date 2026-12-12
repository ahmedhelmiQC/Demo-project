import { Page , Locator, expect } from "@playwright/test";

import products from "./products.json";

export class ShopPage{

    private page : Page;

    readonly checkoutBtn : Locator;

    constructor(page:Page){
        this.page = page;
        
        this.checkoutBtn = page.locator("//a [@class='nav-link']");
    }

    productCard(productname:string){
        return this.page.locator("app-card").filter({hasText: productname});
    }

    async addProduct(productname:string){
        const product = this.productCard(productname).getByRole("button",{name:"Add"});
        await product.click();
        }
    

    async checkCart(){
        await expect(this.checkoutBtn).toHaveCount(2);
    }
}
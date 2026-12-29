import { Locator, Page , BrowserContext, expect} from "@playwright/test";
import { Context } from "node:vm";


export class Dashboard {

    private readonly page:Page;
    readonly email    : Locator;
    readonly password : Locator;
    readonly loginBtn : Locator;
    readonly coatCard : Locator;
   readonly acceleratorLinlk : Locator;
    context: any;

    constructor(page:Page){
       this.page=page;
        this.coatCard = page.locator(".col-lg-4").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:" Add To Cart"});
       this.email    = page.getByPlaceholder("email@example.com");
       this.password = page.getByPlaceholder("enter your passsword");
       this.loginBtn = page.getByRole("button", {name:"Login"});
       this.acceleratorLinlk = page.getByRole("link", {name: /Career Event/});
    }
     user={
        email    : "original.ahmed99@gmail.com",
        password : "Ahmed@123"
    }

    async login (){
        await this.email.fill(this.user.email);
        await this.password.fill(this.user.password);
        await this.loginBtn.click();
    }

    async handelTabs(){
        const [newtab] = await Promise.all([
            this.page.waitForEvent("popup"), this.acceleratorLinlk.click()
        ]);

        await newtab.waitForLoadState("domcontentloaded");
        expect(newtab.url()).toContain("rahulshettyacademy");

        await newtab.close();
        expect(this.acceleratorLinlk).toBeVisible();

    }

    async coat():Promise<void>{
        await this.coatCard.click();
    }
}
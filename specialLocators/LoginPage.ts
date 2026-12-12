import { Locator, Page } from "@playwright/test";
import { basePage } from "./basePage";
import data from "./data.json";

export class LoginPage extends basePage{

    readonly name : Locator;
    readonly email : Locator;
    readonly password : Locator;
    readonly checkBtn : Locator;
    readonly gender : Locator;
    readonly status : Locator;
    readonly submitBtn: Locator;

    readonly shopPage : Locator;

    constructor(page:Page){
        super(page);
        this.name = page.locator('form input[name="name"]').first();
        this.email = page.locator('form input[name="email"]');
        this.password = page.getByPlaceholder("Password");
        this.checkBtn = page.getByRole("checkbox",{name: "Check me out if you Love IceCreams!"});
        this.gender = page.getByLabel("Gender");
        this.status = page.getByLabel(data["Employment Status"]);
        this.submitBtn = page.getByRole("button",{name:"Submit"});

        this.shopPage = page.getByRole("link", {name:"Shop"});
    }

    async open(): Promise<void> {
        await super.open();
    }

    async fillForm(){
        await this.name.fill(data.Name);
        await this.email.fill(data.Email);
        await this.password.fill(data.Password);
        await this.checkBtn.click();
        await this.gender.selectOption(data.Gender);
        await this.status.check();
    }

    async Submit(){
        await this.submitBtn.click();
    }

    async openShopPage(){
        await this.shopPage.click()
    }
}
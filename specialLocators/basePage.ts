import{Page} from "@playwright/test";

export class basePage{

    static readonly URL = "https://rahulshettyacademy.com/angularpractice/";
    private page : Page;

    constructor(page:Page){
        this.page = page;
    }

    async open(){
        await this.page.goto(basePage.URL);
    }
}
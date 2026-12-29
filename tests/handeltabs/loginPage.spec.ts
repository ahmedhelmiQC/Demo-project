import { test} from "@playwright/test";
import {Dashboard} from "./Dashboard";
test.use({
    launchOptions: {slowMo: 800},
});




test("adds todo Items",async ({page})=>{
    const card = new Dashboard(page);
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await card.login();
    await card.handelTabs();
    await card.coat();
})

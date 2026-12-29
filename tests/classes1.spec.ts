import {test , expect , Locator ,type Page} from "@playwright/test";

test.use({
    launchOptions :{slowMo :800},
});
class Todo{
    static readonly URL = "https://demo.playwright.dev/todomvc";

    private readonly page : Page;
    readonly toDoInput : Locator;
    readonly toDoItem : Locator;

    constructor(page: Page){
        this.page = page;
        this.toDoInput = page.getByPlaceholder("What needs to be done?");
        this.toDoItem = page.getByTestId("todo-item");
    }

    async open():Promise<void>{
        await this.page.goto(Todo.URL);
    }

    async toDoItems (item : string): Promise<void>{
        await this.toDoInput.fill(item);
        await this.toDoInput.press("Enter");
    }
}



test("adds ToDo Items",async({page})=>{
    const todo = new Todo(page);

    await todo.open();
    await todo.toDoItems("Ahmed Helmy");

    await expect(todo.toDoItem).toHaveCount(1);
    await expect(todo.toDoItem).toContainText("Ahmed Helmy");
})
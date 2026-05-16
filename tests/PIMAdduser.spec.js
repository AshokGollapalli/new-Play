import { LoginPage } from "../HRMpages/LoginPage";
import { BASE_URL, USERNAME, PASSWORD } from "../HRMutils/envConfig";
import { PIMpage } from "../HRMpages/PIMpage";
import { test, expect } from "@playwright/test";


test.describe('PIM Add Employee', () => {
   // let loginPage;
   // let pimPage;



    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const pimPage = new PIMpage(page);
        await page.goto(BASE_URL);
        await loginPage.login(USERNAME, PASSWORD);
    })

    test('Add Employee', async ({ page }) => {
        const pimPage = new PIMpage(page);
        await pimPage.addEmployee('John', 'Doe');       
        await pimPage.searchEmployee('John Doe');
        
    })
})
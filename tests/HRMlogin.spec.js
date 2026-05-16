import {test,expect} from '@playwright/test'
import { LoginPage } from '../HRMpages/LoginPage';
import { BASE_URL, USERNAME, PASSWORD } from '../HRMutils/envConfig';



test('Login to OrangeHRM', async({page})=>{
    const loginPage = new LoginPage(page);

    await page.goto(BASE_URL);
    await loginPage.login(USERNAME, PASSWORD);
    //verify text of dashoard
    
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

})
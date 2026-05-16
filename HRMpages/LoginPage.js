import { LoginPageLocators } from "../HRMlocators/LoginPageLocators";


export class LoginPage 
{
    constructor(page)
    {
        this.page = page;
    }   
    async login(username,password)
    {
       // await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        await this.page.fill(LoginPageLocators.usernameInput,username);
        //alternate method for filling username
        //await this.page.LoginPageLocators.usernameInput.fill(username);
        await this.page.fill(LoginPageLocators.passwordInput,password);
        await this.page.click(LoginPageLocators.loginButton);
    }




}
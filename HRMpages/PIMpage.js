import { PIMlocators } from "../HRMlocators/PIMlocators.js";
import { expect } from "@playwright/test";

export class PIMpage
{

    constructor(page )
    {
        this.page = page;
       // this.locators = PIMlocators;
    }
    async addEmployee(firstName, lastName)
    {
        await this.page.click(PIMlocators.pimlink  );
        await this.page.click(PIMlocators.addEmployee);
        await this.page.fill(PIMlocators.firstName, firstName);
        await this.page.fill(PIMlocators.lastName, lastName);
        await this.page.click(PIMlocators.savebtn);
    }
    async searchEmployee(employeeName)
    {
        await this.page.click(PIMlocators.employeeList);
        await this.page.waitForSelector(PIMlocators.employeeNameSearch);
        await this.page.fill(PIMlocators.employeeNameSearch, employeeName);

        await this.page.click(PIMlocators.searchbtn);
        await this.page.waitForTimeout(5000);
        await expect(this.page.locator(PIMlocators.recordFound)).toBeVisible();
        //wait for sometime to see the result
        
        
    }
}
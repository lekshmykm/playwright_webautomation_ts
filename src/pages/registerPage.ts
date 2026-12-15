import { test,expect } from "@playwright/test";
import { basePage } from "./basePage";
import { generateRegistrationDetails } from "../utils/userDetails";

export class registerPage extends basePage {
    
    private inputFormSubmitLink = this.page.getByRole('link', { name: 'Input Form Submit' });
    private submitButton =this.page.getByRole('button', { name: 'Submit'});
    private name = this.page.locator('#name');
    private inputEmail = this.page.locator('#inputEmail4');
    private inputPassword = this.page.locator('#inputPassword4');
    private company =this.page.locator('#company');
    private websitename = this.page.locator('#websitename');
    private country = this.page.locator('select[name="country"]');
    private inputCity = this.page.locator('#inputCity');
    private inputAddress1 = this.page.locator('#inputAddress1');
    private inputAddress2 = this.page.locator('#inputAddress2');
    private inputState =this.page.locator('#inputState');
    private inputZip = this.page.locator('#inputZip');

    async clickInputFormSubmit() :Promise<void>  {
        await this.inputFormSubmitLink.click()

    }

    async clickSubmit() :Promise<void>  {
        await this.submitButton.click()
    }  

    async registrationForm() :Promise<void>  {
        const randomUser = generateRegistrationDetails(); 
        await this.name.fill(randomUser.name)
        await this.inputEmail.fill(randomUser.email)
        await this.inputPassword.fill(randomUser.password)
        await this.company.fill(randomUser.company)
        await this.websitename.fill(randomUser.website)
        await this.country.selectOption({label: 'United States'});
        await this.inputCity.fill(randomUser.city)
        await this.inputAddress1.fill(randomUser.address1)
        await this.inputAddress2.fill(randomUser.address2)  
        await this.inputState.fill(randomUser.state)
        await this.inputZip.fill(randomUser.zipCode)
    } 
 }
   
   
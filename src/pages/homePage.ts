import { Locator,Page } from "playwright";
import { test, expect } from "@playwright/test";
import { basePage } from "./basePage";

export class homePage extends basePage {

  private simpleFormDemoLink = this.page.getByRole('link', { name: 'Simple Form Demo' });
  private enterMessageTextbox = this.page.getByRole('textbox', { name: 'Please enter your Message' });
  private getCheckedValueButton = this.page.getByRole('button', { name: 'Get Checked Value'});
  private cookie = this.page.locator('#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll');
  private verifyText =this.page.locator('#user-message #message');
  private dragDropSliderLink = this.page.getByRole('link', { name: 'Drag & Drop Sliders' });
  private slider8 = this.page.locator('#slider8 input.sp__range');
  private slider3 = this.page.locator('#slider3 input.sp__range');
  private successVerification = this.page.locator('#rangeSuccess');

  async navigateToHomePage(): Promise<void>  {
    await this.navigate('');
  }

  async clickDemoHome() :Promise<void>  {
    await this.simpleFormDemoLink.click()
  }

  async enterText(text: string) :Promise<void>  {
    await this.enterMessageTextbox.dblclick()
    await this.enterMessageTextbox.fill(text)
  }

  async verifyContent(text: string) :Promise<void>  {
    await expect(this.verifyText).toContainText(text)
  }

  async clickGetCheckedValue() :Promise<void>  {
    await this.getCheckedValueButton.click()
    await expect(this.getCheckedValueButton).toBeEnabled({timeout : 60000})
    if(await this.cookie.isVisible()){
      await this.cookie.click()
    }
    await this.getCheckedValueButton.click()
  }

  async clickDragDrop() :Promise<void>  {
    await this.dragDropSliderLink.click()
  }

  async clickSlider(input: string) :Promise<void>  {
     await this.slider8.click()
     await this.slider3.click()
     await this.slider3.fill(input);
  }

  async verifySliderOutput(input: string) :Promise<void>  {
     await expect(this.successVerification).toContainText(input)
  }  
    
}   


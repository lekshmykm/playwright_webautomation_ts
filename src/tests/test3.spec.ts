import { test, expect } from '@playwright/test';
import { registerPage } from "../pages/registerPage";
import { homePage } from "../pages/homePage";

test.describe("scenario to do registration and negation validation", () => {
  test('scenario-3', async ({ page }) => {
    const register = new registerPage(page);
    const home = new homePage(page);
    await home.navigateToHomePage();
    await register.clickInputFormSubmit();
    await register.clickSubmit();
    await expect(page.getByText('Please fill in this field'));
    await register.registrationForm();
    await register.clickSubmit();
    await expect(page.getByText('Thanks for contacting us, we will get back to you shortly'));
}) 
});

 const captchaFrame = this.page.frameLocator('iframe[title*="verification"], iframe[src*="friendlycaptcha"]');
  const captchaCheckbox =await captchaFrame.locator('.checkbox.icon')
  await page.waitForTimeout(400);
   await captchaCheckbox.hover();
  await page.waitForTimeout(12000); 
  await captchaCheckbox.click({ delay: 150 });
  await expect(captchaCheckbox).toHaveAttribute('aria-checked', 'true', { timeout: 20000 });

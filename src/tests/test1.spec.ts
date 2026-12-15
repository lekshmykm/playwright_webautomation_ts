import { test, expect } from '@playwright/test';
import { homePage } from "../pages/homePage";

test.describe("scenario to verify text message change", () => {
  test('scenario-1', async ({ page }) => {
    const home = new homePage(page);
    await home.navigateToHomePage();
    await home.clickDemoHome();
    await expect(page).toHaveURL(/simple-form-demo/);
    var inputText = 'Welcome to TestMu AI';
    await home.enterText(inputText);
    await home.clickGetCheckedValue();
    await home.verifyContent(inputText)
  })
});
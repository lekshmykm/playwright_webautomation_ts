import { test, expect } from '@playwright/test';
import { homePage } from "../pages/homePage";

test.describe("scenario to verify slider change", () => {
  test('scenario-2', async ({ page }) => {
      const home = new homePage(page);
      await home.navigateToHomePage();
      await home.clickDragDrop()
      await home.clickSlider('95');
      await home.verifySliderOutput('95');
  })
  });
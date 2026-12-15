import type { Page } from "@playwright/test";

export class basePage {

  
  constructor(public page: Page) {
    this.page = page;
   
  }
  async navigate(path: string) : Promise<void> {
    await this.page.goto(path);
     }
  }
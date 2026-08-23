import { Page } from '@playwright/test';
import { BasePage } from '../base';

class MainPage extends BasePage {
  constructor(page: Page) {
    super('/', page);
  }
}

export default MainPage;

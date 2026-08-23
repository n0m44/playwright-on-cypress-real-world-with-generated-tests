import { Page } from '@playwright/test';
import { BasePage } from '../base';
import Typography from '../mui/material/Typography';

/**
 * Главная страница
 */
class MainPage extends BasePage {
  private userFullName = new Typography(this.page, 'sidenavUserFullName');

  constructor(page: Page) {
    super('/', page);
  }
}

export default MainPage;

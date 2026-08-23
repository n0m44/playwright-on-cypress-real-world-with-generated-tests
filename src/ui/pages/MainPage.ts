import { Page } from '@playwright/test';
import { BasePage } from '../base';
import { NewTransactionButton } from '../rwa/navigation';

/**
 * Главная страница со списком транзакций
 */
class MainPage extends BasePage {
  private readonly newTransactionButton: NewTransactionButton = new NewTransactionButton(this.page, 'newTransactionButton');

  constructor(page: Page) {
    super('/', page);
  }

  /** Нажать кнопку создания новой транзакции */
  async clickNewTransaction(): Promise<this> {
    await this.newTransactionButton.click();
    return this;
  }

  /** Проверить видимость кнопки создания новой транзакции */
  async shouldNewTransactionButtonBeVisible(): Promise<this> {
    await this.newTransactionButton.shouldBeVisible();
    return this;
  }
}

export default MainPage;

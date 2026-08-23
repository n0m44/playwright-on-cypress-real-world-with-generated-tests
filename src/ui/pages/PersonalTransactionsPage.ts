import { Page } from '@playwright/test';
import { BasePage } from '../base';
import { MineTab } from '../rwa/navigation';
import { MineTransactionsList, TransactionItem } from '../rwa/transactions';

/**
 * Страница личных транзакций (вкладка «Mine»).
 * Отображает только собственные транзакции текущего пользователя.
 */
class PersonalTransactionsPage extends BasePage {
  private readonly mineTab: MineTab = new MineTab(this.page, 'mineTab');
  private readonly mineTransactionsList: MineTransactionsList = new MineTransactionsList(
    this.page,
    'transactionItem-',
  );

  constructor(page: Page) {
    super('/personal', page);
  }

  /** Нажать вкладку «Mine» */
  async clickMineTab(): Promise<this> {
    await this.mineTab.click();
    return this;
  }

  /** Проверить видимость вкладки «Mine» */
  async shouldMineTabBeVisible(): Promise<this> {
    await this.mineTab.shouldBeVisible();
    return this;
  }

  /** Проверить количество транзакций в списке «Mine» */
  async shouldMineTransactionsHaveCount(count: number): Promise<this> {
    await this.mineTransactionsList.shouldHaveCount(count);
    return this;
  }

  /** Получить карточку транзакции по индексу в списке «Mine» */
  async getMineTransactionItemAt(index: number): Promise<TransactionItem> {
    return this.mineTransactionsList.itemAt(index);
  }
}

export default PersonalTransactionsPage;

import { Page } from '@playwright/test';
import { BasePage } from '../base';
import { Button, List } from '../mui/material';

/**
 * Страница списка транзакций (главная) с вкладками Everyone/Friends/Mine
 */
class TransactionsPage extends BasePage {
  /** Кнопка создания новой транзакции в навбаре */
  private newTransaction = new Button(this.page, 'newTransactionButton');

  /** Вкладка только со своими переводами */
  private mineTab = new Button(this.page, 'mineTab');

  /** Список транзакций активной вкладки */
  private transactions = new List(this.page, 'transactionItem-');

  constructor(page: Page) {
    super('/', page);
  }

  /** Кликнуть по кнопке создания новой транзакции */
  public async clickNewTransaction() {
    await this.newTransaction.click();
  }

  /**
   * Проверяет видимость кнопки создания новой транзакции.
   * Кнопка присутствует в шапке только авторизованному пользователю,
   * поэтому проверка подтверждает завершение входа и переход на главную.
   */
  public async shouldNewTransactionButtonBeVisible() {
    await this.newTransaction.shouldBeVisible();
  }

  /** Кликнуть по вкладке Mine (мои транзакции) */
  public async clickMineTab() {
    await this.mineTab.click();
  }

  /**
   * Проверяет количество транзакций в списке активной вкладки.
   * @param expected - ожидаемое количество транзакций.
   */
  public async shouldTransactionsHaveCount(expected: number) {
    await this.transactions.shouldHaveCount(expected);
  }

  /**
   * Проверяет, что среди транзакций есть содержащая переданный текст.
   * @param text - ожидаемый текст транзакции.
   */
  public async shouldAnyTransactionContainText(text: string) {
    await this.transactions.shouldAnyItemContainText(text);
  }
}

export default TransactionsPage;

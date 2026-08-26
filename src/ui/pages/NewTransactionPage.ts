import { Page } from '@playwright/test';
import { BasePage } from '../base';
import { Button, List, TextField } from '../mui/material';

/**
 * Страница мастера создания новой транзакции
 */
class NewTransactionPage extends BasePage {
  /** Поле поиска по списку пользователей */
  private usersSearch = new TextField(this.page, 'usersListSearch');

  /** Список пользователей для выбора получателя транзакции */
  private users = new List(this.page, 'userListItem-');

  /** Поле ввода суммы транзакции */
  private amount = new TextField(this.page, 'amountNewTransaction');

  /** Поле ввода заметки к транзакции */
  private note = new TextField(this.page, 'transactionNote');

  /** Кнопка создания запроса транзакции (персона переводит средства текущему пользователю) */
  private requestButton = new Button(this.page, 'createTransactionRequestButton');

  /** Кнопка создания перевода (текущий пользователь отправляет средства персоне) */
  private paymentButton = new Button(this.page, 'createTransactionPaymentButton');

  /** Кнопка создания ещё одной транзакции на экране успешного создания */
  private createAnotherButton = new Button(this.page, 'createAnotherTransactionButton');

  /** Кнопка возврата к списку транзакций на экране успешного создания */
  private returnToTransactionsButton = new Button(this.page, 'returnToTransactionsListButton');

  constructor(page: Page) {
    super('/transaction/new', page);
  }

  /**
   * Ищет получателя по username и выбирает его.
   * Поиск приложения выполняет fuzzy-фильтрацию списка и может вернуть несколько
   * похожих контактов, поэтому после ввода кликается элемент, точно содержащий
   * username получателя, — это гарантирует однозначный выбор.
   *
   * @param username - уникальный username получателя.
   */
  public async searchAndSelectUser(username: string) {
    await this.usersSearch.fill(username);
    await this.users.clickItemContaining(username);
  }

  /** Заполнить поле суммы транзакции */
  public async fillAmount(value: string) {
    await this.amount.fill(value);
  }

  /** Заполнить поле заметки к транзакции */
  public async fillNote(value: string) {
    await this.note.fill(value);
  }

  /** Кликнуть по кнопке создания запроса транзакции */
  public async clickRequest() {
    await this.requestButton.click();
  }

  /** Кликнуть по кнопке создания перевода */
  public async clickPayment() {
    await this.paymentButton.click();
  }

  /** Кликнуть по кнопке создания ещё одной транзакции */
  public async clickCreateAnother() {
    await this.createAnotherButton.click();
  }

  /** Кликнуть по кнопке возврата к списку транзакций */
  public async clickReturnToTransactions() {
    await this.returnToTransactionsButton.click();
  }

  /**
   * Заполняет форму транзакции, используя переданные значения.
   * Пропускает поля, для которых значение не указано.
   * @param params - объект с необязательными полями формы.
   */
  public async fillForm(params: { amount?: string; note?: string }): Promise<void> {
    if (params.amount) {
      await this.fillAmount(params.amount);
    }
    if (params.note) {
      await this.fillNote(params.note);
    }
  }
}

export default NewTransactionPage;

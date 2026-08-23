import { Page } from '@playwright/test';
import { BasePage } from '../base';
import { TextField, Button } from '../mui/material';
import { UsersList } from '../rwa/containers';

/**
 * Страница мастера создания транзакции.
 * Шаг 1 — выбор получателя из списка пользователей,
 * шаг 2 — заполнение суммы и заметки, шаг 3 — экран успешного создания.
 */
class TransactionCreationPage extends BasePage {
  private readonly usersListSearchField: TextField = new TextField(this.page, 'usersListSearch');
  private readonly usersList: UsersList = new UsersList(this.page, 'usersList');
  private readonly amountField: TextField = new TextField(this.page, 'amountNewTransaction');
  private readonly noteField: TextField = new TextField(this.page, 'transactionNote');
  private readonly requestButton: Button = new Button(this.page, 'createTransactionRequestButton');
  private readonly paymentButton: Button = new Button(this.page, 'createTransactionPaymentButton');
  private readonly returnToTransactionsListButton: Button = new Button(
    this.page,
    'returnToTransactionsListButton',
  );
  private readonly createAnotherTransactionButton: Button = new Button(
    this.page,
    'createAnotherTransactionButton',
  );

  constructor(page: Page) {
    super('/transaction/new', page);
  }

  /** Заполнить поле поиска по списку пользователей */
  async fillUsersListSearch(value: string): Promise<this> {
    await this.usersListSearchField.fill(value);
    return this;
  }

  /** Выбрать пользователя в списке по его data-ai */
  async selectUser(dataCodeAI: string): Promise<this> {
    await this.usersList.selectUser(dataCodeAI);
    return this;
  }

  /** Заполнить поле суммы транзакции */
  async fillAmount(value: string): Promise<this> {
    await this.amountField.fill(value);
    return this;
  }

  /** Заполнить поле заметки к транзакции */
  async fillNote(value: string): Promise<this> {
    await this.noteField.fill(value);
    return this;
  }

  /** Нажать кнопку запроса транзакции (Request) */
  async clickRequest(): Promise<this> {
    await this.requestButton.click();
    return this;
  }

  /** Нажать кнопку оплаты транзакции (Pay) */
  async clickPayment(): Promise<this> {
    await this.paymentButton.click();
    return this;
  }

  /** Нажать кнопку возврата к списку транзакций */
  async clickReturnToTransactionsList(): Promise<this> {
    await this.returnToTransactionsListButton.click();
    return this;
  }

  /** Нажать кнопку создания ещё одной транзакции */
  async clickCreateAnotherTransaction(): Promise<this> {
    await this.createAnotherTransactionButton.click();
    return this;
  }

  /** Проверить видимость списка пользователей */
  async shouldUsersListBeVisible(): Promise<this> {
    await this.usersList.shouldBeVisible();
    return this;
  }

  /**
   * Заполнить форму транзакции (поля в визуальном порядке сверху вниз).
   *
   * @param amount - Сумма транзакции.
   * @param note - Заметка к транзакции.
   */
  async fillTransactionForm(amount: string, note: string): Promise<this> {
    await this.fillAmount(amount);
    await this.fillNote(note);
    return this;
  }
}

export default TransactionCreationPage;

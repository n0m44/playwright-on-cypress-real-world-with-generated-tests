import { Page } from '@playwright/test';
import { BasePage } from '../base';
import { Button, List } from '../mui/material';

/**
 * Страница списка банковских счетов
 */
class BankAccountsPage extends BasePage {
  /** Приписка, которую приложение добавляет к названию удалённого банковского счёта */
  private readonly deletedSuffix = ' (Deleted)';

  /** Кнопка создания нового банковского счёта */
  private newBankAccountButton = new Button(this.page, 'newBankAccountButton');

  /** Список банковских счетов пользователя */
  private bankAccounts = new List(this.page, 'bankAccountAccountListItem-');

  constructor(page: Page) {
    super('/bankaccounts', page);
  }

  /** Кликнуть по кнопке создания нового банковского счёта */
  public async clickNewBankAccount() {
    await this.newBankAccountButton.click();
  }

  /**
   * Удаляет банковский счёт, найденный в списке по тексту.
   * @param bankName - название банка, идентифицирующее элемент списка.
   */
  public async deleteBankAccount(bankName: string) {
    await this.bankAccounts.clickNestedInItemContaining(bankName, 'deleteBankAccountButton');
  }

  /**
   * Проверяет количество банковских счетов в списке.
   * @param expected - ожидаемое количество счетов.
   */
  public async shouldBankAccountsHaveCount(expected: number) {
    await this.bankAccounts.shouldHaveCount(expected);
  }

  /**
   * Проверяет, что среди банковских счетов есть содержащий переданный текст.
   * @param text - ожидаемый текст элемента списка.
   */
  public async shouldAnyBankAccountContainText(text: string) {
    await this.bankAccounts.shouldAnyItemContainText(text);
  }

  /**
   * Проверяет, что банковный счёт отмечен удалённым: приложение помечает
   * удалённый счёт припиской к его названию.
   * @param bankName - название банка удалённого счёта.
   */
  public async shouldBankAccountBeDeleted(bankName: string) {
    await this.bankAccounts.shouldAnyItemContainText(`${bankName}${this.deletedSuffix}`);
  }
}

export default BankAccountsPage;

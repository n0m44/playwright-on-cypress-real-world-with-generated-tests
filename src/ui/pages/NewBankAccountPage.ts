import { Page } from '@playwright/test';
import { BasePage } from '../base';
import TextField from '../mui/material/TextField';
import Button from '../mui/material/Button';

/**
 * Страница создания банковского счёта
 */
class NewBankAccountPage extends BasePage {
  /** Поле ввода названия банка */
  private bankNameField = new TextField(this.page, 'bankAccountBankName');

  /** Поле ввода маршрутного номера банка */
  private routingNumberField = new TextField(this.page, 'bankAccountRoutingNumber');

  /** Поле ввода номера счёта */
  private accountNumberField = new TextField(this.page, 'bankAccountAccountNumber');

  /** Кнопка сохранения банковского счёта */
  private saveAccountButton = new Button(this.page, 'bankAccountSaveAccountButton');

  constructor(page: Page) {
    super('/bankaccounts/new', page);
  }

  /**
   * Заполняет поле названия банка.
   * @param value - значение для ввода.
   */
  public async fillBankName(value: string) {
    await this.bankNameField.fill(value);
  }

  /**
   * Заполняет поле маршрутного номера банка.
   * @param value - значение для ввода.
   */
  public async fillRoutingNumber(value: string) {
    await this.routingNumberField.fill(value);
  }

  /**
   * Заполняет поле номера счёта.
   * @param value - значение для ввода.
   */
  public async fillAccountNumber(value: string) {
    await this.accountNumberField.fill(value);
  }

  /** Кликнуть по кнопке сохранения банковского счёта */
  public async clickSaveAccount() {
    await this.saveAccountButton.click();
  }

  /** Проверить видимость поля названия банка */
  public async shouldBankNameFieldBeVisible() {
    await this.bankNameField.shouldBeVisible();
  }

  /** Проверить видимость поля маршрутного номера банка */
  public async shouldRoutingNumberFieldBeVisible() {
    await this.routingNumberField.shouldBeVisible();
  }

  /** Проверить видимость поля номера счёта */
  public async shouldAccountNumberFieldBeVisible() {
    await this.accountNumberField.shouldBeVisible();
  }

  /** Проверить видимость кнопки сохранения банковского счёта */
  public async shouldSaveAccountButtonBeVisible() {
    await this.saveAccountButton.shouldBeVisible();
  }

  /**
   * Заполняет форму создания банковского счёта, используя переданные значения.
   * Пропускает поля, для которых значение не указано.
   * @param params - объект с необязательными полями формы.
   */
  public async fillForm(params: { bankName?: string; routingNumber?: string; accountNumber?: string }): Promise<void> {
    if (params.bankName) {
      await this.fillBankName(params.bankName);
    }
    if (params.routingNumber) {
      await this.fillRoutingNumber(params.routingNumber);
    }
    if (params.accountNumber) {
      await this.fillAccountNumber(params.accountNumber);
    }
  }
}

export default NewBankAccountPage;

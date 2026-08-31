import { Page } from '@playwright/test';
import { BasePage } from '../base';
import TextField from '../mui/material/TextField';
import Button from '../mui/material/Button';

/**
 * Страница онбординга первого входа (диалог поверх главной).
 * Шаг 1 (Get Started) и шаг 3 (Finished) закрываются одной кнопкой Next/Done,
 * шаг 2 (Create Bank Account) содержит форму создания банковского счёта.
 */
class OnboardingPage extends BasePage {
  /** Кнопка перехода к следующему этапу онбординга (Next на шаге 1, Done на шаге 3) */
  private nextStepButton: Button;

  /** Поле ввода названия банка на шаге Create Bank Account */
  private bankNameField: TextField;

  /** Поле ввода маршрутного номера банка на шаге Create Bank Account */
  private routingNumberField: TextField;

  /** Поле ввода номера счёта на шаге Create Bank Account */
  private accountNumberField: TextField;

  /** Кнопка сохранения банковского счёта на шаге Create Bank Account */
  private saveAccountButton: Button;

  constructor(page: Page) {
    super('/', page);
    this.nextStepButton = new Button(this.page, 'nextStepOnboarding');
    this.bankNameField = new TextField(this.page, 'bankAccountBankName');
    this.routingNumberField = new TextField(this.page, 'bankAccountRoutingNumber');
    this.accountNumberField = new TextField(this.page, 'bankAccountAccountNumber');
    this.saveAccountButton = new Button(this.page, 'bankAccountSaveAccountButton');
  }

  /** Кликнуть по кнопке перехода к следующему этапу (Next/Done) */
  public async clickNextStep() {
    await this.nextStepButton.click();
  }

  /** Кликнуть по кнопке сохранения банковского счёта */
  public async clickSaveAccount() {
    await this.saveAccountButton.click();
  }

  /**
   * Заполняет форму создания банковского счёта на шаге Create Bank Account,
   * используя переданные значения. Пропускает поля, для которых значение не указано.
   * @param params - объект с необязательными полями формы.
   */
  public async fillForm(params: { bankName?: string; routingNumber?: string; accountNumber?: string }): Promise<void> {
    if (params.bankName) {
      await this.bankNameField.fill(params.bankName);
    }
    if (params.routingNumber) {
      await this.routingNumberField.fill(params.routingNumber);
    }
    if (params.accountNumber) {
      await this.accountNumberField.fill(params.accountNumber);
    }
  }

  /**
   * Проверяет, что кнопка перехода к следующему этапу исчезла из DOM
   * (диалог онбординга закрыт).
   */
  public async shouldNextStepBeHidden() {
    await this.nextStepButton.shouldBeHidden();
  }

  /**
   * Полностью проходит онбординг первого входа: закрывает шаг Get Started,
   * создаёт банковский счёт на шаге Create Bank Account (шаг Finished
   * появляется после успешного создания счёта), закрывает шаг Finished
   * и ждёт исчезновения диалога онбординга.
   * @param params - параметры создаваемого банковского счёта.
   */
  public async completeOnboarding(params: { bankName: string; routingNumber: string; accountNumber: string }) {
    await this.nextStepButton.shouldBeVisible();
    await this.clickNextStep();
    await this.fillForm(params);
    await this.clickSaveAccount();
    await this.clickNextStep();
    await this.shouldNextStepBeHidden();
  }
}

export default OnboardingPage;

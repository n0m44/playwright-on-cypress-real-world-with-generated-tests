import { Page } from '@playwright/test';
import { BasePage } from '../base';
import { Button, List, Sidenav, Typography } from '../mui/material';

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

  /** Левое меню с пунктами навигации */
  private sidenav = new Sidenav(this.page);

  /** Полное имя пользователя в шапке левого меню */
  private userFullName = new Typography(this.page, 'sidenavUserFullName');

  /** Username пользователя в шапке левого меню */
  private sidenavUsername = new Typography(this.page, 'sidenavUsername');

  constructor(page: Page) {
    super('/', page);
  }

  /**
   * Закрывает онбординг первого входа, если он открыт:
   * шаг Get Started и шаг Finished закрываются одной кнопкой Next/Done.
   * Если онбординга нет, клики не выполняются.
   */
  public async skipOnboardingIfPresent() {
    await this.sidenav.clickItemIfPresent('nextStepOnboarding');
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

  /**
   * Проверяет видимость пункта меню My Account в левом меню.
   * Пункт доступен только авторизованному пользователю.
   */
  public async shouldSidenavUserSettingsBeVisible() {
    await this.sidenav.shouldUserSettingsBeVisible();
  }

  /** Кликнуть по пункту меню My Account (переход к настройкам пользователя) */
  public async clickSidenavUserSettings() {
    await this.sidenav.clickUserSettings();
  }

  /** Кликнуть по пункту меню Bank Accounts (переход к списку банковских счетов) */
  public async clickSidenavBankAccounts() {
    await this.sidenav.clickBankAccounts();
  }

  /**
   * Проверяет, что полное имя пользователя в шапке левого меню
   * содержит переданное значение (обновляется после сохранения профиля).
   * @param text - ожидаемая часть полного имени.
   */
  public async shouldUserFullNameContainText(text: string) {
    await this.userFullName.shouldContainText(text);
  }

  /**
   * Проверяет, что username в шапке левого меню отображается в формате
   * приложения @<username> и не изменился после обновления профиля.
   * @param username - ожидаемый username пользователя.
   */
  public async shouldSidenavUsernameHaveUsername(username: string) {
    await this.sidenavUsername.shouldContainText(`@${username}`, { exact: true });
  }
}

export default TransactionsPage;

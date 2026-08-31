import { Page } from '@playwright/test';
import { BasePage } from '../base';
import TextField from '../mui/material/TextField';
import Button from '../mui/material/Button';

/**
 * Страница аутентификации
 */
class SignInPage extends BasePage {
  private username = new TextField(this.page, 'signInUsername');

  private password = new TextField(this.page, 'signInPassword');

  private signInButton = new Button(this.page, 'signInButton');

  constructor(page: Page) {
    super('/signin', page);
  }

  /**
   * Заполняет поле Username.
   * @param value - значение для ввода.
   */
  public async fillUsername(value: string) {
    await this.username.fill(value);
  }

  /**
   * Заполняет поле Password.
   * @param value - значение для ввода.
   */
  public async fillPassword(value: string) {
    await this.password.fill(value);
  }

  /**
   * Кликает по кнопке SIGN IN.
   */
  public async clickSignIn() {
    await this.signInButton.click();
  }

  /**
   * Проверяет, что страница входа открыта.
   * После регистрации приложение выполняет редирект на /signin без автологина.
   */
  public async shouldBeOpened() {
    await this.page.waitForURL('**/signin');
  }

  /**
   * Заполняет форму аутентификации, используя переданные значения.
   * Пропускает поля, для которых значение не указано.
   * @param params - объект с необязательными полями формы.
   */
  public async fillForm(params: { username?: string; password?: string }): Promise<void> {
    if (params.username) {
      await this.fillUsername(params.username);
    }
    if (params.password) {
      await this.fillPassword(params.password);
    }
  }
}

export default SignInPage;

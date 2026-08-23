import { Page } from '@playwright/test';
import { BasePage } from '../base';
import { TextField, Button } from '../mui/material';

/**
 * Страница аутентификации
 */
class SignInPage extends BasePage {
  private readonly usernameField: TextField = new TextField(this.page, 'signInUsername');
  private readonly passwordField: TextField = new TextField(this.page, 'signInPassword');
  private readonly signInButton: Button = new Button(this.page, 'signInButton');

  constructor(page: Page) {
    super('/signin', page);
  }

  /** Заполнить поле Username */
  async fillUsername(value: string): Promise<this> {
    await this.usernameField.fill(value);
    return this;
  }

  /** Заполнить поле Password */
  async fillPassword(value: string): Promise<this> {
    await this.passwordField.fill(value);
    return this;
  }

  /** Нажать кнопку SIGN IN */
  async clickSignIn(): Promise<this> {
    await this.signInButton.click();
    return this;
  }

  /** Проверить видимость кнопки SIGN IN */
  async shouldSignInButtonBeVisible(): Promise<this> {
    await this.signInButton.shouldBeVisible();
    return this;
  }

  /**
   * Заполнить форму аутентификации (поля в визуальном порядке сверху вниз).
   *
   * @param username - Логин пользователя.
   * @param password - Пароль.
   */
  async fillSignInForm(username: string, password: string): Promise<this> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    return this;
  }
}

export default SignInPage;

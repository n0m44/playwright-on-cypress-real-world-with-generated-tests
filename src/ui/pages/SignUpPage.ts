import { Page } from '@playwright/test';
import { BasePage } from '../base';
import { TextField, Button } from '../mui/material';

/**
 * Страница регистрации
 */
class SignUpPage extends BasePage {
  private readonly firstNameField: TextField = new TextField(this.page, 'signupFirstName');
  private readonly lastNameField: TextField = new TextField(this.page, 'signupLastName');
  private readonly usernameField: TextField = new TextField(this.page, 'signupUsername');
  private readonly passwordField: TextField = new TextField(this.page, 'signupPassword');
  private readonly confirmPasswordField: TextField = new TextField(this.page, 'signupConfirmPassword');
  private readonly signUpButton: Button = new Button(this.page, 'signUpButton');

  constructor(page: Page) {
    super('/signup', page);
  }

  /** Заполнить поле First Name */
  async fillFirstName(value: string): Promise<this> {
    await this.firstNameField.fill(value);
    return this;
  }

  /** Заполнить поле Last Name */
  async fillLastName(value: string): Promise<this> {
    await this.lastNameField.fill(value);
    return this;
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

  /** Заполнить поле Confirm Password */
  async fillConfirmPassword(value: string): Promise<this> {
    await this.confirmPasswordField.fill(value);
    return this;
  }

  /** Нажать кнопку SIGN UP */
  async clickSignUp(): Promise<this> {
    await this.signUpButton.click();
    return this;
  }

  /** Проверить видимость кнопки SIGN UP */
  async shouldSignUpButtonBeVisible(): Promise<this> {
    await this.signUpButton.shouldBeVisible();
    return this;
  }

  /**
   * Заполнить форму регистрации целиком (поля в визуальном порядке сверху вниз).
   *
   * @param firstName - Имя пользователя.
   * @param lastName - Фамилия пользователя.
   * @param username - Логин пользователя.
   * @param password - Пароль.
   * @param confirmPassword - Подтверждение пароля.
   */
  async fillSignUpForm(
    firstName: string,
    lastName: string,
    username: string,
    password: string,
    confirmPassword: string,
  ): Promise<this> {
    await this.fillFirstName(firstName);
    await this.fillLastName(lastName);
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.fillConfirmPassword(confirmPassword);
    return this;
  }
}

export default SignUpPage;

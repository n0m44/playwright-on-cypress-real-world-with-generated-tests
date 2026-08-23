import { Page } from '@playwright/test';
import { BasePage } from '../base';
import TextField from '../mui/material/TextField';
import Button from '../mui/material/Button';

/**
 * Страница регистрации
 */
class SignUpPage extends BasePage {
  private firstName = new TextField(this.page, 'signupFirstNameInput');

  private lastName = new TextField(this.page, 'signupLastNameInput');

  private username = new TextField(this.page, 'usernameInput');

  private password = new TextField(this.page, 'passwordInput');

  private confirmPassword = new TextField(this.page, 'confirmPasswordInput');

  private signUpButton = new Button(this.page, 'signUpButton');

  constructor(page: Page) {
    super('/signup', page);
  }

  /**
   * Заполняет поле First Name.
   * @param value - значение для ввода.
   */
  public async fillFirstName(value: string) {
    await this.firstName.fill(value);
  }

  /**
   * Заполняет поле Last name.
   * @param value - значение для ввода.
   */
  public async fillLastName(value: string) {
    await this.lastName.fill(value);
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
   * Заполняет поле Confirm Password.
   * @param value - значение для ввода.
   */
  public async fillConfirmPassword(value: string) {
    await this.confirmPassword.fill(value);
  }

  /**
   * Кликает по кнопке SIGN UP.
   */
  public async clickSignUp() {
    await this.signUpButton.click();
  }

  /**
   * Заполняет форму регистрации, используя переданные значения.
   * Пропускает поля, для которых значение не указано.
   * @param params - объект с необязательными полями формы.
   */
  public async fillForm(params: {
    firstName?: string;
    lastName?: string;
    username?: string;
    password?: string;
    confirmPassword?: string;
  }): Promise<void> {
    if (params.firstName) {
      await this.fillFirstName(params.firstName);
    }
    if (params.lastName) {
      await this.fillLastName(params.lastName);
    }
    if (params.username) {
      await this.fillUsername(params.username);
    }
    if (params.password) {
      await this.fillPassword(params.password);
    }
    if (params.confirmPassword) {
      await this.fillConfirmPassword(params.confirmPassword);
    }
  }
}

export default SignUpPage;

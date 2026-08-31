import { Page } from '@playwright/test';
import { BasePage } from '../base';
import TextField from '../mui/material/TextField';
import Button from '../mui/material/Button';

/**
 * Страница настроек пользователя (My Account).
 * Позволяет изменить имя, фамилию, email и телефон; email и телефон
 * имеют валидацию, блокирующую кнопку сохранения при невалидных значениях.
 */
class UserSettingsPage extends BasePage {
  /** Текст ошибки валидации email (константа страницы) */
  private readonly invalidEmailError = 'Must contain a valid email address';

  /** Текст ошибки валидации телефона (константа страницы) */
  private readonly invalidPhoneError = 'Phone number is not valid';

  /** Текст required-ошибки email (константа страницы) */
  private readonly requiredEmailError = 'Enter an email address';

  /** Текст required-ошибки телефона (константа страницы) */
  private readonly requiredPhoneError = 'Enter a phone number';

  /** Валидный email для воспроизведения required-ошибки по схеме заполнить-затем-очистить */
  private readonly requiredEmailSeed = 'valid.user@example.com';

  /** Валидный телефон для воспроизведения required-ошибки по схеме заполнить-затем-очистить */
  private readonly requiredPhoneSeed = '5551234567';

  /** Поле ввода имени пользователя */
  private readonly firstName: TextField;

  /** Поле ввода фамилии пользователя */
  private readonly lastName: TextField;

  /** Поле ввода email пользователя (есть валидация) */
  private readonly email: TextField;

  /** Поле ввода телефона пользователя (есть валидация) */
  private readonly phone: TextField;

  /** Кнопка сохранения изменений */
  private readonly saveButton: Button;

  constructor(page: Page) {
    super('/user/settings', page);
    this.firstName = new TextField(this.page, 'userFirstName');
    this.lastName = new TextField(this.page, 'userLastName');
    this.email = new TextField(this.page, 'userEmail');
    this.phone = new TextField(this.page, 'userPhone');
    this.saveButton = new Button(this.page, 'saveUserSettingsButton');
  }

  /**
   * Заполняет поле First Name.
   * @param value - значение для ввода.
   */
  public async fillFirstName(value: string) {
    await this.firstName.fill(value);
  }

  /**
   * Заполняет поле Last Name.
   * @param value - значение для ввода.
   */
  public async fillLastName(value: string) {
    await this.lastName.fill(value);
  }

  /**
   * Заполняет поле Email.
   * @param value - значение для ввода.
   */
  public async fillEmail(value: string) {
    await this.email.fill(value);
  }

  /**
   * Заполняет поле Phone Number.
   * @param value - значение для ввода.
   */
  public async fillPhone(value: string) {
    await this.phone.fill(value);
  }

  /** Кликнуть по кнопке сохранения изменений */
  public async clickSave() {
    await this.saveButton.click();
  }

  /** Проверить видимость кнопки сохранения изменений */
  public async shouldSaveButtonBeVisible() {
    await this.saveButton.shouldBeVisible();
  }

  /** Проверить видимость поля Email */
  public async shouldEmailFieldBeVisible() {
    await this.email.shouldBeVisible();
  }

  /** Проверить видимость поля Phone Number */
  public async shouldPhoneFieldBeVisible() {
    await this.phone.shouldBeVisible();
  }

  /** Проверяет, что поле Email показывает ошибку невалидного адреса */
  public async shouldEmailHaveInvalidEmailError() {
    await this.email.shouldContainText(this.invalidEmailError, { exact: false });
  }

  /** Проверяет, что поле Phone показывает ошибку невалидного номера */
  public async shouldPhoneHaveInvalidPhoneError() {
    await this.phone.shouldContainText(this.invalidPhoneError, { exact: false });
  }

  /** Проверяет, что поле Email не показывает ошибку невалидного адреса */
  public async shouldEmailNotHaveInvalidEmailError() {
    await this.email.shouldContainText(this.invalidEmailError, { should: false });
  }

  /** Проверяет, что поле Phone не показывает ошибку невалидного номера */
  public async shouldPhoneNotHaveInvalidPhoneError() {
    await this.phone.shouldContainText(this.invalidPhoneError, { should: false });
  }

  /** Проверяет, что кнопка сохранения заблокирована (валидация не пройдена) */
  public async shouldSaveButtonBeDisabled() {
    await this.saveButton.shouldBeDisabled();
  }

  /** Проверяет, что кнопка сохранения разблокирована (валидация пройдена) */
  public async shouldSaveButtonBeEnabled() {
    await this.saveButton.shouldBeEnabled();
  }

  /**
   * Проверяет, что поле First Name содержит переданное значение.
   *
   * @param value - ожидаемое значение поля.
   */
  public async shouldFirstNameHaveValue(value: string) {
    await this.firstName.shouldHaveValue(value);
  }

  /**
   * Проверяет, что поле Last Name содержит переданное значение.
   *
   * @param value - ожидаемое значение поля.
   */
  public async shouldLastNameHaveValue(value: string) {
    await this.lastName.shouldHaveValue(value);
  }

  /**
   * Проверяет, что поле Email содержит переданное значение.
   *
   * @param value - ожидаемое значение поля.
   */
  public async shouldEmailHaveValue(value: string) {
    await this.email.shouldHaveValue(value);
  }

  /**
   * Проверяет, что поле Phone содержит переданное значение.
   *
   * @param value - ожидаемое значение поля.
   */
  public async shouldPhoneHaveValue(value: string) {
    await this.phone.shouldHaveValue(value);
  }

  /**
   * Заполняет форму настроек пользователя, используя переданные значения.
   * Пропускает поля, для которых значение не указано.
   * @param params - объект с необязательными полями формы.
   */
  public async fillForm(params: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
  }): Promise<void> {
    if (params.firstName) {
      await this.fillFirstName(params.firstName);
    }
    if (params.lastName) {
      await this.fillLastName(params.lastName);
    }
    if (params.email) {
      await this.fillEmail(params.email);
    }
    if (params.phone) {
      await this.fillPhone(params.phone);
    }
  }

  /**
   * Заполняет поле Email валидным значением и очищает его — единственная
   * схема, после которой приложение показывает required-текст под полем.
   */
  public async fillEmailThenClear() {
    await this.email.fill(this.requiredEmailSeed);
    await this.email.fill('');
  }

  /**
   * Заполняет поле Phone валидным значением и очищает его — единственная
   * схема, после которой приложение показывает required-текст под полем.
   */
  public async fillPhoneThenClear() {
    await this.phone.fill(this.requiredPhoneSeed);
    await this.phone.fill('');
  }

  /**
   * Проверяет, что поле Email показывает required-ошибку
   * (вызывается после fillEmailThenClear).
   */
  public async shouldEmailHaveRequiredEmailError() {
    await this.email.shouldContainHelperText(this.requiredEmailError);
  }

  /**
   * Проверяет, что поле Phone показывает required-ошибку
   * (вызывается после fillPhoneThenClear).
   */
  public async shouldPhoneHaveRequiredPhoneError() {
    await this.phone.shouldContainHelperText(this.requiredPhoneError);
  }

  /**
   * Проверяет, что поле Email не показывает текстов ошибок валидации и required.
   */
  public async shouldEmailNotHaveAnyError() {
    await this.email.shouldNotContainHelperText(this.invalidEmailError);
    await this.email.shouldNotContainHelperText(this.requiredEmailError);
  }

  /**
   * Проверяет, что поле Phone не показывает текстов ошибок валидации и required.
   */
  public async shouldPhoneNotHaveAnyError() {
    await this.phone.shouldNotContainHelperText(this.invalidPhoneError);
    await this.phone.shouldNotContainHelperText(this.requiredPhoneError);
  }

  /**
   * Сохраняет настройки профиля и ждёт успешного PATCH-запроса обновления
   * пользователя (единственный доступный признак успеха — снекбара в приложении нет).
   */
  public async saveSettings() {
    const responsePromise = this.page.waitForResponse(
      (response) => response.request().method() === 'PATCH' && response.url().includes('/users/') && response.status() === 204,
    );
    await this.saveButton.click();
    await responsePromise;
  }

  /**
   * Повторно открывает страницу настроек (перезагрузка) для проверки
   * сохранённых значений после нового запроса к серверу.
   * Ожидает готовности формы, которая после полной перезагрузки
   * отрисовывается позже (реавторизация и загрузка данных профиля).
   */
  public async reload() {
    await this.page.reload();
    await this.saveButton.shouldBeVisible();
  }
}

export default UserSettingsPage;

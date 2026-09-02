import { expect, Page } from '@playwright/test';
import { BasePage } from '../base';
import TextField from '../mui/material/TextField';
import Button from '../mui/material/Button';
import Typography from '../mui/material/Typography';
import { ProfilePatchRequest } from '../../api/types';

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

  /** Текст ошибки обязательности email (константа страницы) */
  private readonly requiredEmailError = 'Enter an email address';

  /** Текст ошибки обязательности телефона (константа страницы) */
  private readonly requiredPhoneError = 'Enter a phone number';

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

  /** Полное имя пользователя в боковом меню */
  private readonly sidenavUserFullName: Typography;

  constructor(page: Page) {
    super('/user/settings', page);
    this.firstName = new TextField(this.page, 'userFirstName');
    this.lastName = new TextField(this.page, 'userLastName');
    this.email = new TextField(this.page, 'userEmail');
    this.phone = new TextField(this.page, 'userPhone');
    this.saveButton = new Button(this.page, 'saveUserSettingsButton');
    this.sidenavUserFullName = new Typography(this.page, 'sidenavUserFullName');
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

  /**
   * Проверяет, что обновление профиля выполнено REST PATCH-запросом
   * на /users/{userId} (не GraphQL) с корректным телом и кодом 204.
   *
   * @param patchRequests - сетевой журнал PATCH-запросов, собранный фикстурой.
   * @param userId - идентификатор пользователя из фикстуры.
   * @param expectedPayload - ожидаемое полезное тело PATCH-запроса.
   */
  public async shouldProfileBeUpdatedByPatch(
    patchRequests: ProfilePatchRequest[],
    userId: string,
    expectedPayload: { id: string; firstName: string; lastName: string; email: string; phoneNumber: string },
  ) {
    await expect
      .poll(
        async () => patchRequests.some((request) => new URL(request.url).pathname === `/users/${userId}`),
        { message: `PATCH-запрос должен быть отправлен на /users/${userId}` },
      )
      .toBeTruthy();

    const patchRequest = patchRequests.find((request) => new URL(request.url).pathname === `/users/${userId}`)!;
    expect(patchRequest.method, 'Обновление профиля должно выполняться методом PATCH').toBe('PATCH');
    expect(patchRequest.body, 'Тело PATCH-запроса должно содержать данные профиля').toEqual(expectedPayload);
    expect(patchRequest.status, 'Обновление профиля должно завершиться 204 No Content').toBe(204);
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

  /** Проверить видимость поля First Name */
  public async shouldFirstNameFieldBeVisible() {
    await this.firstName.shouldBeVisible();
  }

  /** Проверить видимость поля Last Name */
  public async shouldLastNameFieldBeVisible() {
    await this.lastName.shouldBeVisible();
  }

  /** Очистить поле Email */
  public async clearEmail() {
    await this.email.fill('');
  }

  /** Очистить поле Phone Number */
  public async clearPhone() {
    await this.phone.fill('');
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

  /** Проверяет, что поле Email показывает ошибку обязательности (пустое поле) */
  public async shouldEmailHaveRequiredEmailError() {
    await this.email.shouldContainText(this.requiredEmailError, { exact: false });
  }

  /** Проверяет, что поле Email не показывает ошибку обязательности */
  public async shouldEmailNotHaveRequiredEmailError() {
    await this.email.shouldContainText(this.requiredEmailError, { should: false });
  }

  /** Проверяет, что поле Phone показывает ошибку обязательности (пустое поле) */
  public async shouldPhoneHaveRequiredPhoneError() {
    await this.phone.shouldContainText(this.requiredPhoneError, { exact: false });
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
   * Проверяет, что боковое меню показывает полное имя пользователя.
   *
   * @param fullName - ожидаемое полное имя (например, 'Updated U').
   */
  public async shouldSidenavUserFullNameContainText(fullName: string) {
    await this.sidenavUserFullName.shouldContainText(fullName, { exact: false });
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

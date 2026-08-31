import { test as base } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { CreateBankAccountParams, RegisterUserParams } from '../api/types';
import {
  ApiWrappers,
  PreparedUser,
  RegistrationCredentials,
  SecondBankAccountParams,
  TransactionRecipients,
  UserSettingsParams,
} from './types';

/**
 * Генерирует username с заданным префиксом: timestamp в base36 + случайный суффикс.
 * Разные префиксы у двух получателей гарантируют, что username одного
 * не окажется подстрокой/похожим токеном username другого при fuzzy-поиске
 * получателя в мастере транзакции.
 *
 * @param prefix - осмысленный префикс username (например, 'req' или 'pay').
 * @returns Уникальный username.
 */
function generateUsername(prefix: string): string {
  return `${prefix}${Date.now().toString(36)}${faker.string.alphanumeric({ length: 5, casing: 'lower' })}`;
}

/**
 * Фабрика параметров регистрации: генерирует данные нового пользователя.
 *
 * @param usernamePrefix - префикс для username (для уникальных получателей).
 * @returns Случайные параметры регистрации (RegisterUserParams).
 */
function generateRegistrationParams(usernamePrefix = 'u'): RegisterUserParams {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    password: faker.internet.password({ length: 13 }),
    username: generateUsername(usernamePrefix),
  };
}

/**
 * Фабрика параметров банковского счёта: генерирует номер счёта и маршрутный номер.
 *
 * @param bankName - название банка.
 * @returns Случайные параметры для CreateBankAccount.
 */
function generateBankAccountParams(bankName: string): CreateBankAccountParams {
  return {
    accountNumber: faker.string.numeric(9),
    routingNumber: faker.string.numeric(9),
    bankName,
  };
}

/**
 * Фикстура данных второго банковского счёта: уникальное название банка
 * и случайные номера для заполнения формы создания счёта через UI.
 */
export const secondBankAccountTest = base.extend<SecondBankAccountParams>({
  secondBankAccountParams: async ({}, use) => {
    await use(generateBankAccountParams(`Second ${faker.company.name()} Bank`));
  },
});

/**
 * Фикстура данных формы настроек пользователя: начальные значения полей
 * (регистрация), невалидные значения для проверок валидации email/phone
 * и валидные данные для сохранения профиля.
 */
export const userSettingsTest = base.extend<UserSettingsParams>({
  userSettingsParams: async ({}, use) => {
    await use({
      invalid: {
        email: 'brokenemail.ru',
        phone: '12345',
      },
      valid: {
        firstName: 'Valid',
        lastName: 'User',
        email: `valid+${Date.now()}@example.com`,
        phone: '5551234567',
      },
      signUp: {
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
      },
      bankAccount: generateBankAccountParams('Test Bank'),
    });
  },
});

/**
 * Фикстура сгенерированных учётных данных для регистрации нового пользователя
 * через UI (username уникален, пароль не короче 8 символов).
 */
export const registrationCredentialsTest = base.extend<RegistrationCredentials>({
  registrationCredentials: async ({}, use) => {
    const params = generateRegistrationParams();

    await use({ username: params.username, password: params.password });
  },
});

/**
 * Расширенная фикстура подготовленных данных: аутентифицированный пользователь
 * с созданным банковским счётом (сессия API установлена в cookie-jar api-контекста).
 */
export const preparedUserTest = base.extend<PreparedUser & ApiWrappers>({
  preparedUser: async ({ api }, use) => {
    const params = generateRegistrationParams();
    const user = await api.users.registration(params);
    const authenticatedUser = await api.users.login({ username: params.username, password: params.password });
    await api.bankAccount.createBankAccount({
      ...generateBankAccountParams(`${user.firstName} ${user.lastName} Bank`),
    });

    await use({
      user: authenticatedUser,
      credentials: { username: params.username, password: params.password },
    });
  },
});

/**
 * Фикстура получателей транзакций: два пользователя, созданные через API
 * и доступные для поиска по уникальному username в мастере транзакции.
 */
export const recipientsTest = base.extend<TransactionRecipients & ApiWrappers>({
  recipients: async ({ api }, use) => {
    const [one, two] = await Promise.all([
      api.users.registration(generateRegistrationParams('req')),
      api.users.registration(generateRegistrationParams('pay')),
    ]);

    await use({ one, two });
  },
});

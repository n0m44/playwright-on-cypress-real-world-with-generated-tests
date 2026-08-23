import { test as base } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { RegisterUserParams } from '../api/types';
import { ApiWrappers, Helpers, SignUpUser, UserWithBankAccount } from './types';

/** Генерирует уникальные данные для регистрации пользователя. */
const newSignUpUser = (): SignUpUser => ({
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  username: faker.internet.username(),
  password: faker.internet.password({ length: 13 }),
});

/**
 * Фикстура-хелпер: генерация данных пользователей и создание
 * банковского счёта для уже зарегистрированного пользователя через API.
 */
export const helpersTest = base.extend<Helpers & ApiWrappers>({
  helpers: async ({ api }, use) => {
    await use({
      /**
       * Создаёт банковский счёт через мутацию CreateBankAccount
       * для переданного зарегистрированного пользователя.
       * Аутентифицирует API-контекст через login (мутация требует сессию).
       */
      withUserWithBankAccount: async (user: SignUpUser): Promise<UserWithBankAccount> => {
        const loginResponse = await api.users.login(user);
        const createdAccount = await api.bankAccount.createBankAccount({
          bankName: `${user.firstName} ${user.lastName} Bank`,
          accountNumber: faker.finance.accountNumber(10),
          routingNumber: faker.finance.routingNumber(),
          userId: loginResponse.user.id,
        });

        return {
          user: loginResponse.user,
          credentials: user,
          bankAccount: createdAccount.data.createBankAccount,
        };
      },
      newSignUpUser,
    });
  },
});

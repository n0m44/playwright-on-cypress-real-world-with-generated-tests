import { test as base } from '@playwright/test';
import BankAccountApiWrapper from '../api/BankAccountApiWrapper';
import UsersApiWrapper from '../api/UsersApiWrapper';
import { RegisterUserParams, User } from '../api/types';
import { ApiWrappers } from './types';
import { faker } from '@faker-js/faker';

type Helpers = {
  helpers: {
    withUser: () => Promise<User>;
  };
};

export const helpersTest = base.extend<Helpers & ApiWrappers>({
  helpers: async ({ api }, use) => {
    const userData: RegisterUserParams = {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      password: faker.internet.password({ length: 13 }),
      username: faker.internet.username(),
    };

    await use({
      withUser: async () => api.users.registration(userData),
    });
  },
});

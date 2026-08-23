import { test as base } from '@playwright/test';
import BankAccountApiWrapper from '../api/BankAccountApiWrapper';
import UsersApiWrapper from '../api/UsersApiWrapper';
import { ApiWrappers } from './types';

export const apiTest = base.extend<ApiWrappers>({
  api: async ({ page }, use) => {
    await use({
      bankAccount: new BankAccountApiWrapper(page),
      users: new UsersApiWrapper(page),
    });
  },
});

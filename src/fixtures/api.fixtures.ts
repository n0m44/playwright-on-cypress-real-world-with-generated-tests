import { test as base } from '@playwright/test';
import BankAccountApiWrapper from '../api/BankAccountApiWrapper';
import UsersApiWrapper from '../api/UsersApiWrapper';
import { ApiWrappers } from './types';

export const apiTest = base.extend<ApiWrappers>({
  api: async ({ playwright }, use) => {
    const request = await playwright.request.newContext({ baseURL: 'http://localhost:3001' });
    await use({
      bankAccount: new BankAccountApiWrapper(request),
      users: new UsersApiWrapper(request),
    });
  },
});

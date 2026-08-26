import { test as base } from '@playwright/test';
import BankAccountApiWrapper from '../api/BankAccountApiWrapper';
import UsersApiWrapper from '../api/UsersApiWrapper';
import { ApiWrappers } from './types';

/**
 * Кастомная опция apiBaseURL: базовый URL backend-приложения.
 * Переопределяется из playwright.config (use.apiBaseURL), значение по умолчанию — локальный backend.
 */
export const apiTest = base.extend<{ apiBaseURL: string } & ApiWrappers>({
  apiBaseURL: ['http://localhost:3001', { option: true }],

  api: async ({ playwright, apiBaseURL }, use) => {
    const request = await playwright.request.newContext({ baseURL: apiBaseURL });
    try {
      await use({
        bankAccount: new BankAccountApiWrapper(request),
        users: new UsersApiWrapper(request),
      });
    } finally {
      await request.dispose();
    }
  },
});

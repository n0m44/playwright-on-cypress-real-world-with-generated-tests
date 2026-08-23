import { test as base } from '@playwright/test';
import MainPage from '../ui/pages/MainPage';
import PersonalTransactionsPage from '../ui/pages/PersonalTransactionsPage';
import SignInPage from '../ui/pages/SignInPage';
import SignUpPage from '../ui/pages/SignUpPage';
import TransactionCreationPage from '../ui/pages/TransactionCreationPage';
import { Pages } from './types';

export const pagesTest = base.extend<Pages>({
  pages: async ({ page }, use) => {
    await use({
      main: new MainPage(page),
      signIn: new SignInPage(page),
      signUp: new SignUpPage(page),
      transactionCreation: new TransactionCreationPage(page),
      personal: new PersonalTransactionsPage(page),
    });
  },
});

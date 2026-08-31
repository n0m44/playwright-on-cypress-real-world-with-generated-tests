import { test as base } from '@playwright/test';
import SignUpPage from '../ui/pages/SignUpPage';
import SignInPage from '../ui/pages/SignInPage';
import MainPage from '../ui/pages/MainPage';
import TransactionsPage from '../ui/pages/TransactionsPage';
import NewTransactionPage from '../ui/pages/NewTransactionPage';
import OnboardingPage from '../ui/pages/OnboardingPage';
import BankAccountsPage from '../ui/pages/BankAccountsPage';
import NewBankAccountPage from '../ui/pages/NewBankAccountPage';
import UserSettingsPage from '../ui/pages/UserSettingsPage';
import { Pages } from './types';

export const pagesTest = base.extend<Pages>({
  pages: async ({ page }, use) => {
    await use({
      main: new MainPage(page),
      signIn: new SignInPage(page),
      signUp: new SignUpPage(page),
      transactions: new TransactionsPage(page),
      newTransaction: new NewTransactionPage(page),
      onboarding: new OnboardingPage(page),
      bankAccounts: new BankAccountsPage(page),
      newBankAccount: new NewBankAccountPage(page),
      userSettings: new UserSettingsPage(page),
    });
  },
});

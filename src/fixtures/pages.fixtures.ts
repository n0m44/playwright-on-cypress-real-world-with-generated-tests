import { test as base } from '@playwright/test';
import SignUpPage from '../ui/pages/SignUpPage';
import SignInPage from '../ui/pages/SignInPage';
import MainPage from '../ui/pages/MainPage';
import { Pages } from './types';

export const pagesTest = base.extend<Pages>({
  pages: async ({ page }, use) => {
    await use({
      main: new MainPage(page),
      signIn: new SignInPage(page),
      signUp: new SignUpPage(page),
    });
  },
});

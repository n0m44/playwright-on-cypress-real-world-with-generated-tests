import { mergeTests } from '@playwright/test';
import { preparedUserTest, recipientsTest, secondBankAccountTest, userSettingsTest } from './helpers.fixtures';
import { apiTest } from './api.fixtures';
import { pagesTest } from './pages.fixtures';
import { profilePatchLogTest } from './profilePatchLog.fixtures';

export const test = mergeTests(
  apiTest,
  pagesTest,
  preparedUserTest,
  recipientsTest,
  secondBankAccountTest,
  userSettingsTest,
  profilePatchLogTest,
);

export { expect } from '@playwright/test';

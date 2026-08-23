import { mergeTests } from '@playwright/test';
import { helpersTest } from './helpers.fixtures';
import { apiTest } from './api.fixtures';
import { pagesTest } from './pages.fixtures';
import { transactionsDataTest, contactsDataTest } from './data.fixtures';

export const test = mergeTests(apiTest, pagesTest, helpersTest, transactionsDataTest, contactsDataTest);

export { expect } from '@playwright/test';

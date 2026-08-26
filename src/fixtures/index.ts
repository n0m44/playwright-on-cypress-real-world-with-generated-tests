import { mergeTests } from '@playwright/test';
import { preparedUserTest, recipientsTest } from './helpers.fixtures';
import { apiTest } from './api.fixtures';
import { pagesTest } from './pages.fixtures';

export const test = mergeTests(apiTest, pagesTest, preparedUserTest, recipientsTest);

export { expect } from '@playwright/test';

import { mergeTests } from '@playwright/test';
import { helpersTest } from './helpers.fixtures';
import { apiTest } from './api.fixtures';
import { pagesTest } from './pages.fixtures';

export const test = mergeTests(apiTest, pagesTest, helpersTest);

export { expect } from '@playwright/test';

import { Page } from '@playwright/test';

class BaseApiWrapper {
  constructor(protected readonly page: Page) {}
}

export default BaseApiWrapper;

import { Page } from '@playwright/test';

/**
 * Базовый класс страницы для тестов Playwright.
 * Предоставляет общие методы и утилиты для работы со страницами.
 */
class BasePage {
  /**
   * @param page - Объект страницы Playwright.
   */
  constructor(private readonly page: Page) {}
}

export default BasePage;

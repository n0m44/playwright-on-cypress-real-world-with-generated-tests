import { Page } from '@playwright/test';

/**
 * Базовый класс страницы для тестов Playwright.
 * Предоставляет общие методы и утилиты для работы со страницами.
 */
class BasePage {
  /**
   * @param path - Путь к странице
   * @param page - Объект страницы Playwright.
   */
  constructor(protected readonly path: string, protected readonly page: Page) {}

  /**
   * Открыть страницу по ей пути, переданному в конструктор
   */
  public async open(): Promise<void> {
    await this.page.goto(this.path);
  }
}

export default BasePage;

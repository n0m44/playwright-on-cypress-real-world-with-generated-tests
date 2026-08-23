import { Page } from '@playwright/test';

/**
 * Базовый класс-обёртка для работы с API.
 * Предоставляет общий доступ к объекту Page из Playwright,
 * который используется для выполнения HTTP-запросов.
 */
class BaseApiWrapper {
  /**
   * @param page - экземпляр Page из Playwright, через который выполняются запросы.
   */
  constructor(protected readonly page: Page) {}
}

export default BaseApiWrapper;

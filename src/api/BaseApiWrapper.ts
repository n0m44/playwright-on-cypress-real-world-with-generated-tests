import { APIRequestContext } from '@playwright/test';

/**
 * Базовый класс-обёртка для работы с API.
 * Предоставляет общий доступ к объекту Page из Playwright,
 * который используется для выполнения HTTP-запросов.
 */
class BaseApiWrapper {
  /**
   * @param request - изменённый экземпляр Request из Playwright, через который выполняются запросы.
   */
  constructor(protected readonly request: APIRequestContext) {}
}

export default BaseApiWrapper;

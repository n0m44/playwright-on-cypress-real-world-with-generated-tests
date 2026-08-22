import { expect, Locator, Page } from '@playwright/test';
import { ShouldContainTextOptions } from './types';

/**
 * Базовый AI-компонент для взаимодействия с элементами, идентифицируемыми атрибутом `data-ai`.
 * Предоставляет общие проверки и вспомогательные методы для локаторов в тестах Playwright.
 */
class BaseComponentAI {
  /**
   * @param page - Объект страницы Playwright.
   * @param dataCodeAI - Значение атрибута `data-ai`, используемое для поиска элемента.
   */
  constructor(protected readonly page: Page, private readonly dataCodeAI: string) {}

  /**
   * Возвращает Playwright-локатор для элемента.
   * @returns Локатор элемента с атрибутом `[data-ai="..."]`.
   */
  protected locator(): Locator {
    return this.page.locator(`[data-ai="${this.dataCodeAI}"]`);
  }

  /**
   * Заполняет элемент текстом (аналог `fill` в Playwright).
   *
   * @param text - Текст для ввода.
   * @returns Текущий экземпляр для цепочки вызовов.
   */
  public async fill(text: string): Promise<this> {
    await this.locator().fill(text);
    return this;
  }

  /**
   * Ожидает появления элемента в DOM (состояние `'attached'`).
   * @returns Текущий экземпляр для цепочки вызовов.
   */
  public async wait(): Promise<this> {
    const locator = this.locator();
    await locator.waitFor();
    return this;
  }

  /**
   * Проверяет, что элемент видим (состояние `'visible'`).
   * @returns Текущий экземпляр для цепочки вызовов.
   */
  public async shouldBeVisible(): Promise<this> {
    await this.locator().waitFor();
    return this;
  }

  /**
   * Проверяет, содержит ли элемент указанный текст или не содержит его.
   *
   * @param text - Текст для проверки.
   * @param options - Дополнительные настройки.
   * @param options.should - Если `true`, проверяется, что элемент содержит текст;
   *   если `false` (или не указано) – что элемент **не** содержит текст.
   * @param options.exact - Если `true` и `should` равен `true`, используется точное совпадение текста (`toHaveText`);
   *   иначе – частичное совпадение (`toContainText`). Не учитывается, когда `should` ложен.
   * @returns Текущий экземпляр для цепочки вызовов.
   */
  public async shouldContainText(text: string, options?: ShouldContainTextOptions) {
    if (options?.should) {
      // Исправлено: передаём text в соответствующий метод
      await expect(this.locator())[options.exact ? 'toHaveText' : 'toContainText'](text);
    } else {
      await expect(this.locator()).not.toContainText(text);
    }

    return this;
  }
}

export default BaseComponentAI;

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
   * Кликнуть на элемент
   */
  public async click() {
    await this.locator().click();
  }

  /**
   * Заполняет элемент текстом (аналог `fill` в Playwright).
   *
   * @param text - Текст для ввода.
   */
  public async fill(text: string) {
    await this.locator().fill(text);
  }

  /**
   * Ожидает появления элемента в DOM (состояние `'attached'`).
   */
  public async wait() {
    await this.locator().waitFor({ state: 'attached' });
  }

  /**
   * Проверяет, что элемент видим (состояние `'visible'`).
   */
  public async shouldBeVisible() {
    await this.locator().waitFor({ state: 'visible' });
  }

  /**
   * Проверяет, что элемент скрыт или отсутствует в DOM (состояние `'hidden'`).
   */
  public async shouldBeHidden() {
    await this.locator().waitFor({ state: 'hidden' });
  }

  /**
   * Проверяет, содержит ли элемент указанный текст или не содержит его.
   *
   * @param text - Текст для проверки.
   * @param options - Дополнительные настройки.
   * @param options.should - Если `true` (или не указано), проверяется, что элемент содержит текст;
   *   если `false` – что элемент **не** содержит текст.
   * @param options.exact - Если `true` и `should` равен `true`, используется точное совпадение текста (`toHaveText`);
   *   иначе – частичное совпадение (`toContainText`). Не учитывается, когда `should` ложен
   */
  public async shouldContainText(text: string, options?: ShouldContainTextOptions) {
    const should = options?.should ?? true;
    if (should) {
      await expect(this.locator())[options?.exact ? 'toHaveText' : 'toContainText'](text);
    } else {
      await expect(this.locator()).not.toContainText(text);
    }
  }

  /**
   * Проверяет, что элемент заблокирован (атрибут disabled / aria-disabled).
   */
  public async shouldBeDisabled() {
    await expect(this.locator()).toBeDisabled();
  }

  /**
   * Проверяет, что элемент доступен для взаимодействия (не disabled).
   */
  public async shouldBeEnabled() {
    await expect(this.locator()).toBeEnabled();
  }
}

export default BaseComponentAI;

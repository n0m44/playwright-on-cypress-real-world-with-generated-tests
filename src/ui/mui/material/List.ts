import { expect, Locator, Page } from '@playwright/test';

/**
 * Компонент списка Mui/Material с динамическими data-ai кодами элементов.
 * Элементы списка ищутся по префиксу их data-ai кода (например, "transactionItem-").
 * Не наследует BaseComponentAI: у списка нет единого элемента для locator()/click()/fill().
 */
class List {
  /**
   * @param page - Объект страницы Playwright.
   * @param prefix - Префикс data-ai кода элементов списка.
   */
  constructor(private readonly page: Page, private readonly prefix: string) {}

  /**
   * Возвращает локатор всех элементов списка.
   *
   * @returns Локатор элементов с атрибутом `[data-ai^="..."]`.
   */
  private items(): Locator {
    return this.page.locator(`[data-ai^="${this.prefix}"]`);
  }

  /**
   * Кликает по элементу списка по индексу.
   *
   * @param index - Индекс элемента (от нуля).
   */
  public async clickItemAt(index: number): Promise<void> {
    await this.items().nth(index).click();
  }

  /**
   * Кликает по первому элементу списка, содержащему переданный текст (с авто-ожиданием).
   *
   * @param text - Текст для однозначной идентификации элемента.
   */
  public async clickItemContaining(text: string): Promise<void> {
    await this.items().filter({ hasText: text }).first().click();
  }

  /**
   * Проверяет количество элементов списка (с авто-ожиданием).
   *
   * @param expected - Ожидаемое количество элементов.
   */
  public async shouldHaveCount(expected: number): Promise<void> {
    await expect(this.items()).toHaveCount(expected);
  }

  /**
   * Проверяет, что элемент списка по индексу содержит текст (с авто-ожиданием).
   *
   * @param index - Индекс элемента (от нуля).
   * @param text - Ожидаемый текст.
   */
  public async shouldItemContainText(index: number, text: string): Promise<void> {
    await expect(this.items().nth(index)).toContainText(text);
  }

  /**
   * Проверяет, что хотя бы один элемент списка содержит текст (с авто-ожиданием).
   *
   * @param text - Ожидаемый текст.
   */
  public async shouldAnyItemContainText(text: string): Promise<void> {
    await expect(this.items().filter({ hasText: text }).first()).toBeVisible();
  }

  /**
   * Кликает по вложенному элементу с указанным data-ai кодом внутри первого
   * элемента списка, содержащего переданный текст (с авто-ожиданием).
   *
   * @param text - Текст для однозначной идентификации элемента списка.
   * @param nestedDataCodeAI - Значение атрибута data-ai вложенного элемента.
   */
  public async clickNestedInItemContaining(text: string, nestedDataCodeAI: string): Promise<void> {
    await this.items()
      .filter({ hasText: text })
      .first()
      .locator(`[data-ai="${nestedDataCodeAI}"]`)
      .click();
  }
}

export default List;

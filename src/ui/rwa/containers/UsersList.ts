import { Locator, Page } from '@playwright/test';
import { BaseComponentAI } from '../../base';

/**
 * Контейнер «Список пользователей» на первом шаге мастера создания транзакции.
 * Содержит элементы пользователей с динамическими data-ai вида `userListItem-<id>`.
 */
class UsersList extends BaseComponentAI {
  /**
   * @param page - Объект страницы Playwright.
   * @param dataCodeAI - Значение data-ai контейнера списка.
   */
  constructor(page: Page, dataCodeAI: string) {
    super(page, dataCodeAI);
  }

  /**
   * Возвращает локатор элемента пользователя по его data-ai.
   *
   * @param dataCodeAI - Значение data-ai элемента вида `userListItem-<id>`.
   * @returns Локатор элемента пользователя.
   */
  protected userItemLocator(dataCodeAI: string): Locator {
    return this.page.locator(`[data-ai="${dataCodeAI}"]`);
  }

  /**
   * Выбирает пользователя в списке, кликая по его элементу.
   *
   * @param dataCodeAI - Значение data-ai элемента вида `userListItem-<id>`.
   * @returns Текущий экземпляр для чейнинга.
   */
  public async selectUser(dataCodeAI: string): Promise<this> {
    await this.userItemLocator(dataCodeAI).click();
    return this;
  }
}

export default UsersList;

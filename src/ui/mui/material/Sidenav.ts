import { Locator, Page } from '@playwright/test';

/**
 * Компонент левого меню приложения (MUI) с навигационными пунктами.
 * Пункты меню разнесены по разным data-ai кодам без общего корня,
 * поэтому компонент не наследует BaseComponentAI и хранит набор
 * локаторов пунктов по их data-ai кодам.
 */
class Sidenav {
  /**
   * @param page - Объект страницы Playwright.
   */
  constructor(private readonly page: Page) {}

  /**
   * Возвращает локатор пункта меню по его data-ai коду.
   *
   * @param dataCodeAI - Значение атрибута `data-ai` пункта меню.
   * @returns Локатор пункта меню.
   */
  private item(dataCodeAI: string): Locator {
    return this.page.locator(`[data-ai="${dataCodeAI}"]`);
  }

  /**
   * Кликает по пункту меню, если он присутствует в DOM.
   * Используется для необязательной навигации: пункт может отсутствовать
   * в конкретном состоянии страницы, тогда клик не выполняется.
   *
   * @param dataCodeAI - Значение атрибута `data-ai` пункта меню.
   */
  public async clickItemIfPresent(dataCodeAI: string): Promise<void> {
    const item = this.item(dataCodeAI);
    const count = await item.count();
    if (count > 0) {
      await item.first().click();
    }
  }

  /**
   * Кликает по пункту меню Bank Accounts (переход к списку банковских счетов).
   */
  public async clickBankAccounts(): Promise<void> {
    await this.item('sidenavBankAccount').click();
  }

  /**
   * Кликает по пункту меню My Account (переход к настройкам пользователя).
   */
  public async clickUserSettings(): Promise<void> {
    await this.item('sidenavUserSettings').click();
  }

  /**
   * Проверяет, что пункт меню My Account видим (только авторизованному пользователю).
   */
  public async shouldUserSettingsBeVisible(): Promise<void> {
    await this.item('sidenavUserSettings').waitFor({ state: 'visible' });
  }
}

export default Sidenav;

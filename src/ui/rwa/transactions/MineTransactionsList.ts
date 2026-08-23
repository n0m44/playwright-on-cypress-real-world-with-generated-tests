import { expect, Locator, Page } from '@playwright/test';
import { BaseComponentAI } from '../../base';
import TransactionItem from './TransactionItem';

/**
 * Контейнер списка транзакций на вкладке «Mine».
 * Карточки транзакций имеют динамические data-ai вида `transactionItem-<id>`
 * и не имеют собственного контейнера с data-ai, поэтому список строится
 * по префиксу атрибута data-ai.
 */
class MineTransactionsList extends BaseComponentAI {
  /** Префикс data-ai карточек транзакций списка. */
  private readonly prefix: string;

  /**
   * @param page - Объект страницы Playwright.
   * @param dataCodeAI - Префикс data-ai карточек транзакций (`transactionItem-`).
   */
  constructor(page: Page, dataCodeAI: string) {
    super(page, dataCodeAI);
    this.prefix = dataCodeAI;
  }

  /**
   * Возвращает локатор всех карточек транзакций списка.
   *
   * @returns Локатор карточек транзакций.
   */
  protected itemsLocator(): Locator {
    return this.page.locator(`[data-ai^="${this.prefix}"]`);
  }

  /**
   * Ожидает появления первой карточки транзакции в DOM.
   *
   * @returns Текущий экземпляр для чейнинга.
   */
  public override async wait(): Promise<this> {
    await this.itemsLocator().first().waitFor();
    return this;
  }

  /**
   * Проверяет количество отображённых карточек транзакций.
   *
   * @param count - Ожидаемое количество транзакций.
   * @returns Текущий экземпляр для чейнинга.
   */
  public async shouldHaveCount(count: number): Promise<this> {
    await expect(this.itemsLocator()).toHaveCount(count);
    return this;
  }

  /**
   * Возвращает карточку транзакции по её порядковому индексу в списке.
   *
   * @param index - Нулевой индекс карточки в списке.
   * @returns Экземпляр TransactionItem для работы с карточкой.
   */
  public async itemAt(index: number): Promise<TransactionItem> {
    const dataCodeAI = await this.itemsLocator().nth(index).getAttribute('data-ai');
    if (!dataCodeAI) {
      throw new Error(`Карточка транзакции с индексом ${index} не найдена в списке`);
    }
    return new TransactionItem(this.page, dataCodeAI);
  }
}

export default MineTransactionsList;

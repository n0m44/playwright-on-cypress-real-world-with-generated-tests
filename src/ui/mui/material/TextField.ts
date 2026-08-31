import { expect } from '@playwright/test';
import { BaseComponentAI } from '../../base';

/**
 * Компонент текстового поля Material UI.
 * Наследует функциональность базового AI-компонента и переопределяет метод fill.
 */
class TextField extends BaseComponentAI {
  /**
   * Заполняет текстовое поле через вложенный элемент `<input>`.
   *
   * @param text - Текст для ввода.
   */
  public override async fill(text: string) {
    await this.locator().locator('input').fill(text);
  }

  /**
   * Проверяет, что вложенный элемент `<input>` содержит переданное значение (с авто-ожиданием).
   *
   * @param value - Ожидаемое значение поля ввода.
   */
  public async shouldHaveValue(value: string) {
    await expect(this.locator().locator('input')).toHaveValue(value);
  }

  /**
   * Проверяет, что текст элемента содержит переданный текст и не содержит
   * значения вложенного поля ввода — так проверяются тексты ошибок (helper-text),
   * которые приложение рендерит под полем и не пересекает со значением поля.
   *
   * @param text - Ожидаемый текст helper-text.
   */
  public async shouldContainHelperText(text: string) {
    await expect(this.locator()).toContainText(text);
    const value = await this.locator().locator('input').inputValue();
    if (value.length > 0) {
      await expect(this.locator()).not.toContainText(value);
    }
  }

  /**
   * Проверяет, что текст элемента не содержит переданный текст helper-text
   * (отсутствие текста ошибки под полем).
   *
   * @param text - Текст helper-text, которого не должно быть.
   */
  public async shouldNotContainHelperText(text: string) {
    await expect(this.locator()).not.toContainText(text);
  }
}

export default TextField;

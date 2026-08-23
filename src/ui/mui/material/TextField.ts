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
}

export default TextField;

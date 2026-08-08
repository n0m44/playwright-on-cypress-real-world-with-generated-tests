/**
 * Параметры для проверки текста в компоненте
 */
export type ShouldContainTextOptions = {
  /** Должен ли элемент содержать текст (`true`) или не содержать (`false`). */
  should?: boolean;
  /** Если `true` и `should` равен `true`, сравнивать точный текст; иначе – частичное совпадение. */
  exact?: boolean;
};

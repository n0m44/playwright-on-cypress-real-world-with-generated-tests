/**
 * Типы для контейнера списка пользователей.
 */

/** Пользователь из списка контактов мастера создания транзакции. */
export type ContactUser = {
  /** Значение data-ai элемента списка (например, `userListItem-aBc123`). */
  dataCodeAI: string;
  /** Username пользователя. */
  username: string;
};

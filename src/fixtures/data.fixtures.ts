import { test as base } from '@playwright/test';
import { ContactsData, TransactionsData } from './types';

/**
 * Фикстура данных транзакций: суммы со знаками и заметки к транзакциям.
 */
export const transactionsDataTest = base.extend<{ transactionsData: TransactionsData }>({
  transactionsData: async ({}, use) => {
    await use({
      minusAmount: '-$500.00',
      plusAmount: '+$500.00',
      requestNote: 'Request payment test',
      paymentNote: 'Payment test',
    });
  },
});

/**
 * Фикстура статичных контактов для мастера создания транзакций.
 * Значения data-ai соответствуют элементам списка пользователей приложения.
 */
export const contactsDataTest = base.extend<{ contactsData: ContactsData }>({
  contactsData: async ({}, use) => {
    await use({
      firstContactDataCodeAI: 'userListItem-uBmeaz5pX',
      secondContactDataCodeAI: 'userListItem-GjWovtg2hr',
    });
  },
});

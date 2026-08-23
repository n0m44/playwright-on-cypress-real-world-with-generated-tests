import { expect, test } from '../src/fixtures';

/**
 * Тест-кейс: регистрация → аутентификация → CreateBankAccount →
 * создание двух транзакций (request $500 и payment $500) →
 * проверка двух транзакций во вкладке «Mine» (+$500.00 / -$500.00).
 */
test('Создание request и payment транзакций на $500 и проверка их в списке «Mine»', async ({
  page,
  pages,
  helpers,
  transactionsData,
  contactsData,
}) => {
  // Подготовка 1: уникальные данные регистрации из фикстуры
  const signUpUser = helpers.newSignUpUser();

  // Подготовка 1: регистрация на /signup через UI
  await pages.signUp.open();
  await pages.signUp.fillSignUpForm(
    signUpUser.firstName,
    signUpUser.lastName,
    signUpUser.username,
    signUpUser.password,
    signUpUser.password,
  );
  await pages.signUp.clickSignUp();
  await pages.signIn.shouldSignInButtonBeVisible();

  // Подготовка 3: банковский счёт через API CreateBankAccount для этого же пользователя
  const { credentials } = await helpers.withUserWithBankAccount(signUpUser);

  // Подготовка 2: аутентификация под созданным пользователем (счёт уже есть → онбординга нет)
  await pages.signIn.fillSignInForm(credentials.username, credentials.password);
  await pages.signIn.clickSignIn();
  await pages.main.shouldNewTransactionButtonBeVisible();

  // 4. Нажимаем кнопку создания новой транзакции
  await pages.main.clickNewTransaction();
  await pages.transactionCreation.shouldUsersListBeVisible();

  // 5. Выбираем первую персону в мастере создания транзакции
  await pages.transactionCreation.selectUser(contactsData.firstContactDataCodeAI);

  // 6. Создаём запрос на транзакцию (request) от этого человека на $500
  await pages.transactionCreation.fillTransactionForm('500', transactionsData.requestNote);
  await pages.transactionCreation.clickRequest();

  // 7. Повторяем на другую персону и создаём перевод (payment) на $500
  await pages.transactionCreation.clickCreateAnotherTransaction();
  await pages.transactionCreation.selectUser(contactsData.secondContactDataCodeAI);
  await pages.transactionCreation.fillTransactionForm('500', transactionsData.paymentNote);
  await pages.transactionCreation.clickPayment();

  // 8. Возвращаемся на страницу с транзакциями
  await pages.transactionCreation.clickReturnToTransactionsList();

  // 9. Переходим в «Мои транзакции»
  await pages.personal.clickMineTab();

  // 10. Проверяем две созданные транзакции: от меня -$500.00 и мне +$500.00
  await pages.personal.shouldMineTransactionsHaveCount(2);

  const firstTransaction = await pages.personal.getMineTransactionItemAt(0);
  await firstTransaction.shouldContainText(signUpUser.firstName, { should: true });
  await firstTransaction.shouldContainText(transactionsData.minusAmount, { should: true });

  const secondTransaction = await pages.personal.getMineTransactionItemAt(1);
  await secondTransaction.shouldContainText(signUpUser.firstName, { should: true });
  await secondTransaction.shouldContainText(transactionsData.plusAmount, { should: true });

  await expect(page).toHaveURL(/personal/);
});

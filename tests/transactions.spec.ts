import { test } from '../src/fixtures';

test.describe('Создание транзакций: запрос и перевод', () => {
  test('создаются запрос (+500$) и перевод (-500$) и отображаются во вкладке Mine', async ({
    page,
    pages,
    preparedUser,
    recipients,
  }) => {
    const { transactions: transactionsPage, newTransaction: newTransactionPage, signIn: signInPage } = pages;

    await signInPage.open();
    await signInPage.fillForm(preparedUser.credentials);
    await signInPage.clickSignIn();
    await page.waitForURL('**/');

    await transactionsPage.clickNewTransaction();
    await page.waitForURL('**/transaction/new');

    await newTransactionPage.searchAndSelectUser(recipients.one.username);
    await newTransactionPage.fillForm({ amount: '500', note: 'Request payment' });
    await newTransactionPage.clickRequest();

    await newTransactionPage.clickCreateAnother();
    await newTransactionPage.searchAndSelectUser(recipients.two.username);
    await newTransactionPage.fillForm({ amount: '500', note: 'Send payment' });
    await newTransactionPage.clickPayment();

    await newTransactionPage.clickReturnToTransactions();
    await transactionsPage.clickMineTab();
    await transactionsPage.shouldTransactionsHaveCount(2);
    await transactionsPage.shouldAnyTransactionContainText('Request payment');
    await transactionsPage.shouldAnyTransactionContainText('Send payment');
    await transactionsPage.shouldAnyTransactionContainText('+$500.00');
    await transactionsPage.shouldAnyTransactionContainText('-$500.00');
  });
});

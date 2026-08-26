import { test } from '../src/fixtures';

test.describe('Управление банковскими счетами', () => {
  test('создаётся и удаляется банковский счёт с отображением изменений в списке', async ({
    pages,
    preparedUser,
    secondBankAccountParams,
  }) => {
    const {
      transactions: transactionsPage,
      signIn: signInPage,
      bankAccounts: bankAccountsPage,
      newBankAccount: newBankAccountPage,
    } = pages;

    await signInPage.open();
    await signInPage.fillForm(preparedUser.credentials);
    await signInPage.clickSignIn();
    await transactionsPage.shouldNewTransactionButtonBeVisible();

    await bankAccountsPage.open();
    await bankAccountsPage.shouldBankAccountsHaveCount(1);

    await bankAccountsPage.clickNewBankAccount();
    await newBankAccountPage.shouldBankNameFieldBeVisible();
    await newBankAccountPage.shouldRoutingNumberFieldBeVisible();
    await newBankAccountPage.shouldAccountNumberFieldBeVisible();
    await newBankAccountPage.shouldSaveAccountButtonBeVisible();
    await newBankAccountPage.fillForm(secondBankAccountParams);
    await newBankAccountPage.clickSaveAccount();

    await bankAccountsPage.shouldAnyBankAccountContainText(secondBankAccountParams.bankName);
    await bankAccountsPage.shouldBankAccountsHaveCount(2);

    await bankAccountsPage.deleteBankAccount(secondBankAccountParams.bankName);

    await bankAccountsPage.shouldBankAccountBeDeleted(secondBankAccountParams.bankName);
    await bankAccountsPage.shouldBankAccountsHaveCount(2);
  });
});

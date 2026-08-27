import { test } from '../src/fixtures';

test.describe('Настройки пользователя (My Account)', () => {
  test('валидация email и phone, сохранение валидных данных с применением изменений после перезагрузки', async ({
    pages,
    preparedUser,
    userSettingsParams,
  }) => {
    const { signIn: signInPage, userSettings: userSettingsPage } = pages;
    const { invalid, valid } = userSettingsParams;

    await signInPage.open();
    await signInPage.fillForm(preparedUser.credentials);
    await signInPage.clickSignIn();
    await pages.transactions.shouldNewTransactionButtonBeVisible();

    await userSettingsPage.open();
    await userSettingsPage.shouldSaveButtonBeVisible();

    await userSettingsPage.fillEmail(invalid.email);
    await userSettingsPage.shouldEmailHaveInvalidEmailError();
    await userSettingsPage.shouldSaveButtonBeDisabled();
    await userSettingsPage.shouldPhoneNotHaveInvalidPhoneError();

    await userSettingsPage.fillEmail(valid.email);
    await userSettingsPage.shouldEmailNotHaveInvalidEmailError();
    await userSettingsPage.fillPhone(invalid.phone);
    await userSettingsPage.shouldPhoneHaveInvalidPhoneError();
    await userSettingsPage.shouldSaveButtonBeDisabled();

    await userSettingsPage.fillForm(valid);
    await userSettingsPage.shouldEmailNotHaveInvalidEmailError();
    await userSettingsPage.shouldPhoneNotHaveInvalidPhoneError();
    await userSettingsPage.shouldSaveButtonBeEnabled();
    await userSettingsPage.clickSave();

    await userSettingsPage.shouldFirstNameHaveValue(valid.firstName);
    await userSettingsPage.shouldLastNameHaveValue(valid.lastName);
    await userSettingsPage.shouldEmailHaveValue(valid.email);
    await userSettingsPage.shouldPhoneHaveValue(valid.phone);

    await userSettingsPage.reload();
    await userSettingsPage.shouldFirstNameHaveValue(valid.firstName);
    await userSettingsPage.shouldLastNameHaveValue(valid.lastName);
    await userSettingsPage.shouldEmailHaveValue(valid.email);
    await userSettingsPage.shouldPhoneHaveValue(valid.phone);
  });
});

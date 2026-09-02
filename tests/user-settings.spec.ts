import { test } from '../src/fixtures';

test.describe('Настройки пользователя (My Account)', () => {
  test('валидация email и phone по классам эквивалентности, сохранение валидных данных с персистентностью после перезагрузки', async ({
    pages,
    preparedUser,
    userSettingsParams,
    profilePatchRequests,
  }) => {
    const { signIn: signInPage, transactions: transactionsPage, userSettings: userSettingsPage } = pages;
    const { valid, emailValidationCases, phoneValidationCases } = userSettingsParams;

    await signInPage.open();
    await signInPage.fillForm(preparedUser.credentials);
    await signInPage.clickSignIn();
    await transactionsPage.shouldNewTransactionButtonBeVisible();

    await userSettingsPage.open();
    await userSettingsPage.shouldSaveButtonBeVisible();
    await userSettingsPage.shouldFirstNameFieldBeVisible();
    await userSettingsPage.shouldLastNameFieldBeVisible();
    await userSettingsPage.shouldEmailFieldBeVisible();
    await userSettingsPage.shouldPhoneFieldBeVisible();

    for (const { value, isValid } of emailValidationCases) {
      await userSettingsPage.fillEmail(value);
      isValid
        ? await userSettingsPage.shouldEmailNotHaveInvalidEmailError()
        : await userSettingsPage.shouldEmailHaveInvalidEmailError();
      await userSettingsPage.shouldSaveButtonBeDisabled();
    }

    await userSettingsPage.clearEmail();
    await userSettingsPage.shouldEmailHaveRequiredEmailError();
    await userSettingsPage.shouldSaveButtonBeDisabled();

    await userSettingsPage.fillPhone(valid.phone);
    await userSettingsPage.fillEmail(valid.email);
    await userSettingsPage.shouldEmailNotHaveInvalidEmailError();
    await userSettingsPage.shouldEmailNotHaveRequiredEmailError();
    await userSettingsPage.shouldSaveButtonBeEnabled();

    for (const { value, isValid } of phoneValidationCases) {
      await userSettingsPage.fillPhone(value);
      isValid
        ? await userSettingsPage.shouldPhoneNotHaveInvalidPhoneError()
        : await userSettingsPage.shouldPhoneHaveInvalidPhoneError();
      isValid
        ? await userSettingsPage.shouldSaveButtonBeEnabled()
        : await userSettingsPage.shouldSaveButtonBeDisabled();
    }

    await userSettingsPage.clearPhone();
    await userSettingsPage.shouldPhoneHaveRequiredPhoneError();
    await userSettingsPage.shouldSaveButtonBeDisabled();

    await userSettingsPage.fillForm(valid);
    await userSettingsPage.shouldSaveButtonBeEnabled();
    await userSettingsPage.clickSave();

    await userSettingsPage.shouldProfileBeUpdatedByPatch(profilePatchRequests, preparedUser.user.id, {
      id: preparedUser.user.id,
      firstName: valid.firstName,
      lastName: valid.lastName,
      email: valid.email,
      phoneNumber: valid.phone,
    });

    await userSettingsPage.shouldFirstNameHaveValue(valid.firstName);
    await userSettingsPage.shouldLastNameHaveValue(valid.lastName);
    await userSettingsPage.shouldEmailHaveValue(valid.email);
    await userSettingsPage.shouldPhoneHaveValue(valid.phone);
    await userSettingsPage.shouldSidenavUserFullNameContainText(`${valid.firstName} ${valid.lastName[0]}`);

    await userSettingsPage.reload();
    await userSettingsPage.shouldFirstNameHaveValue(valid.firstName);
    await userSettingsPage.shouldLastNameHaveValue(valid.lastName);
    await userSettingsPage.shouldEmailHaveValue(valid.email);
    await userSettingsPage.shouldPhoneHaveValue(valid.phone);
    await userSettingsPage.shouldSidenavUserFullNameContainText(`${valid.firstName} ${valid.lastName[0]}`);
  });
});

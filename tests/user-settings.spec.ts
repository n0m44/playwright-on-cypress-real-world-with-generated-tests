import { test } from '../src/fixtures';

test.describe('Настройки профиля пользователя: регистрация, вход, валидация и сохранение', () => {
  test('пользователь регистрируется, входит, создаёт банковский счёт в онбординге и обновляет настройки профиля с проверкой валидации', async ({
    pages,
    registrationCredentials,
    userSettingsParams,
  }) => {
    const {
      transactions: transactionsPage,
      signIn: signInPage,
      signUp: signUpPage,
      onboarding: onboardingPage,
      bankAccounts: bankAccountsPage,
      userSettings: userSettingsPage,
    } = pages;

    await signUpPage.open();
    await signUpPage.fillForm({
      firstName: userSettingsParams.signUp.firstName,
      lastName: userSettingsParams.signUp.lastName,
      username: registrationCredentials.username,
      password: registrationCredentials.password,
      confirmPassword: registrationCredentials.password,
    });
    await signUpPage.clickSignUp();
    await signInPage.shouldBeOpened();

    await signInPage.fillForm(registrationCredentials);
    await signInPage.clickSignIn();
    await transactionsPage.shouldNewTransactionButtonBeVisible();
    await transactionsPage.shouldSidenavUserSettingsBeVisible();

    await onboardingPage.completeOnboarding(userSettingsParams.bankAccount);
    await transactionsPage.clickSidenavBankAccounts();
    await bankAccountsPage.shouldAnyBankAccountContainText(userSettingsParams.bankAccount.bankName);

    await transactionsPage.open();
    await transactionsPage.skipOnboardingIfPresent();
    await transactionsPage.clickSidenavUserSettings();

    await userSettingsPage.shouldSaveButtonBeVisible();
    await userSettingsPage.fillEmail(userSettingsParams.invalid.email);
    await userSettingsPage.shouldEmailHaveInvalidEmailError();
    await userSettingsPage.shouldSaveButtonBeDisabled();

    await userSettingsPage.fillPhone(userSettingsParams.invalid.phone);
    await userSettingsPage.shouldPhoneHaveInvalidPhoneError();
    await userSettingsPage.shouldSaveButtonBeDisabled();

    await userSettingsPage.fillEmail(userSettingsParams.valid.email);
    await userSettingsPage.shouldEmailNotHaveInvalidEmailError();
    await userSettingsPage.fillPhone(userSettingsParams.valid.phone);
    await userSettingsPage.shouldPhoneNotHaveInvalidPhoneError();
    await userSettingsPage.shouldSaveButtonBeEnabled();

    await userSettingsPage.fillEmailThenClear();
    await userSettingsPage.shouldEmailHaveRequiredEmailError();
    await userSettingsPage.shouldSaveButtonBeDisabled();

    await userSettingsPage.fillPhoneThenClear();
    await userSettingsPage.shouldPhoneHaveRequiredPhoneError();
    await userSettingsPage.shouldSaveButtonBeDisabled();

    await userSettingsPage.fillForm(userSettingsParams.valid);
    await userSettingsPage.shouldEmailNotHaveAnyError();
    await userSettingsPage.shouldPhoneNotHaveAnyError();
    await userSettingsPage.shouldSaveButtonBeEnabled();
    await userSettingsPage.saveSettings();

    await userSettingsPage.shouldFirstNameHaveValue(userSettingsParams.valid.firstName);
    await userSettingsPage.shouldLastNameHaveValue(userSettingsParams.valid.lastName);
    await userSettingsPage.shouldEmailHaveValue(userSettingsParams.valid.email);
    await userSettingsPage.shouldPhoneHaveValue(userSettingsParams.valid.phone);
    await transactionsPage.shouldSidenavUserSettingsBeVisible();

    await transactionsPage.open();
    await transactionsPage.skipOnboardingIfPresent();
    await transactionsPage.shouldUserFullNameContainText(userSettingsParams.valid.firstName);
    await transactionsPage.shouldSidenavUsernameHaveUsername(registrationCredentials.username);

    await transactionsPage.clickSidenavUserSettings();
    await userSettingsPage.reload();
    await userSettingsPage.shouldFirstNameHaveValue(userSettingsParams.valid.firstName);
    await userSettingsPage.shouldLastNameHaveValue(userSettingsParams.valid.lastName);
    await userSettingsPage.shouldEmailHaveValue(userSettingsParams.valid.email);
    await userSettingsPage.shouldPhoneHaveValue(userSettingsParams.valid.phone);
    await userSettingsPage.shouldEmailNotHaveAnyError();
    await userSettingsPage.shouldPhoneNotHaveAnyError();
    await userSettingsPage.shouldSaveButtonBeEnabled();
  });
});

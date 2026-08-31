import BankAccountApiWrapper from '../api/BankAccountApiWrapper';
import UsersApiWrapper from '../api/UsersApiWrapper';
import { CreateBankAccountParams, LoginParams, User } from '../api/types';
import MainPage from '../ui/pages/MainPage';
import NewTransactionPage from '../ui/pages/NewTransactionPage';
import OnboardingPage from '../ui/pages/OnboardingPage';
import SignInPage from '../ui/pages/SignInPage';
import SignUpPage from '../ui/pages/SignUpPage';
import TransactionsPage from '../ui/pages/TransactionsPage';
import BankAccountsPage from '../ui/pages/BankAccountsPage';
import NewBankAccountPage from '../ui/pages/NewBankAccountPage';
import UserSettingsPage from '../ui/pages/UserSettingsPage';

export type ApiWrappers = {
  api: {
    bankAccount: BankAccountApiWrapper;
    users: UsersApiWrapper;
  };
};

export type Pages = {
  pages: {
    main: MainPage;
    signIn: SignInPage;
    signUp: SignUpPage;
    transactions: TransactionsPage;
    newTransaction: NewTransactionPage;
    onboarding: OnboardingPage;
    bankAccounts: BankAccountsPage;
    newBankAccount: NewBankAccountPage;
    userSettings: UserSettingsPage;
  };
};

export type PreparedUser = {
  preparedUser: {
    /** Аутентифицированный пользователь с банковским счётом */
    user: User;
    /** Учётные данные для входа через UI */
    credentials: { username: string; password: string };
  };
};

export type RegistrationCredentials = {
  registrationCredentials: LoginParams;
};

export type TransactionRecipients = {
  recipients: {
    /** Первый получатель (для запроса транзакции) */
    one: User;
    /** Второй получатель (для перевода) */
    two: User;
  };
};

export type SecondBankAccountParams = {
  secondBankAccountParams: CreateBankAccountParams;
};

export type UserSettingsParams = {
  userSettingsParams: {
    /** Невалидные значения полей для проверок валидации формы */
    invalid: { email: string; phone: string };
    /** Валидные значения полей для сохранения профиля */
    valid: { firstName: string; lastName: string; email: string; phone: string };
    /** Имя и фамилия для регистрации пользователя через UI (начальные значения профиля) */
    signUp: { firstName: string; lastName: string };
    /** Параметры банковского счёта, создаваемого в онбординге первого входа */
    bankAccount: CreateBankAccountParams;
  };
};

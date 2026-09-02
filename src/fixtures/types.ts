import BankAccountApiWrapper from '../api/BankAccountApiWrapper';
import UsersApiWrapper from '../api/UsersApiWrapper';
import { CreateBankAccountParams, ProfilePatchRequest, User } from '../api/types';
import MainPage from '../ui/pages/MainPage';
import NewTransactionPage from '../ui/pages/NewTransactionPage';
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

/**
 * Значение поля формы и ожидаемый результат валидации
 * (класс эквивалентности / граничное значение).
 */
export type ValidationCase = {
  /** Введённое значение поля */
  value: string;
  /** true — ошибка не должна появиться (значение валидно); false — должна */
  isValid: boolean;
};

export type ProfilePatchLog = {
  /** Сетевой журнал PATCH-запросов, собираемый слушателем страницы за время сценария */
  profilePatchRequests: ProfilePatchRequest[];
};

export type UserSettingsParams = {
  userSettingsParams: {
    /** Валидные значения полей для сохранения профиля */
    valid: { firstName: string; lastName: string; email: string; phone: string };
    /** Классы эквивалентности и граничные значения для валидации email */
    emailValidationCases: ValidationCase[];
    /** Классы эквивалентности и граничные значения для валидации телефона */
    phoneValidationCases: ValidationCase[];
  };
};

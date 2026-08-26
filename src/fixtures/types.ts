import BankAccountApiWrapper from '../api/BankAccountApiWrapper';
import UsersApiWrapper from '../api/UsersApiWrapper';
import { CreateBankAccountParams, User } from '../api/types';
import MainPage from '../ui/pages/MainPage';
import NewTransactionPage from '../ui/pages/NewTransactionPage';
import SignInPage from '../ui/pages/SignInPage';
import SignUpPage from '../ui/pages/SignUpPage';
import TransactionsPage from '../ui/pages/TransactionsPage';
import BankAccountsPage from '../ui/pages/BankAccountsPage';
import NewBankAccountPage from '../ui/pages/NewBankAccountPage';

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

import BankAccountApiWrapper from '../api/BankAccountApiWrapper';
import UsersApiWrapper from '../api/UsersApiWrapper';
import { BankAccount, RegisterUserParams, User } from '../api/types';
import MainPage from '../ui/pages/MainPage';
import PersonalTransactionsPage from '../ui/pages/PersonalTransactionsPage';
import SignInPage from '../ui/pages/SignInPage';
import SignUpPage from '../ui/pages/SignUpPage';
import TransactionCreationPage from '../ui/pages/TransactionCreationPage';

export type ApiWrappers = {
  api: {
    bankAccount: BankAccountApiWrapper;
    users: UsersApiWrapper;
  };
};

export type Pages = {
  pages: {
    signUp: SignUpPage;
    signIn: SignInPage;
    main: MainPage;
    transactionCreation: TransactionCreationPage;
    personal: PersonalTransactionsPage;
  };
};

/** Данные регистрации нового пользователя через UI. */
export type SignUpUser = RegisterUserParams;

export type UserWithBankAccount = {
  /** Зарегистрированный пользователь (создан через UI/API). */
  user: User;
  /** Данные аутентификации пользователя (username/password). */
  credentials: RegisterUserParams;
  /** Созданный банковский счёт пользователя (мутация CreateBankAccount). */
  bankAccount: BankAccount;
};

export type TransactionsData = {
  /** Сумма транзакции, отображаемая в UI со знаком минус. */
  minusAmount: string;
  /** Сумма транзакции, отображаемая в UI со знаком плюс. */
  plusAmount: string;
  /** Заметка request-транзакции. */
  requestNote: string;
  /** Заметка payment-транзакции. */
  paymentNote: string;
};

export type ContactsData = {
  /** data-ai первого контакта (получатель request-транзакции). */
  firstContactDataCodeAI: string;
  /** data-ai второго контакта (получатель payment-транзакции). */
  secondContactDataCodeAI: string;
};

export type Helpers = {
  helpers: {
    /** Создаёт банковский счёт через API для переданного зарегистрированного пользователя. */
    withUserWithBankAccount: (user: SignUpUser) => Promise<UserWithBankAccount>;
    /** Уникальные данные пользователя для регистрации через UI. */
    newSignUpUser: () => SignUpUser;
  };
};

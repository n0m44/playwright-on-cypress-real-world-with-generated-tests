import BankAccountApiWrapper from '../api/BankAccountApiWrapper';
import UsersApiWrapper from '../api/UsersApiWrapper';
import MainPage from '../ui/pages/MainPage';
import SignInPage from '../ui/pages/SignInPage';
import SignUpPage from '../ui/pages/SignUpPage';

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
  };
};

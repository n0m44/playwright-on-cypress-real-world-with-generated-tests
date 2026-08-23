export type User = {
  id: string;
  uuid: string;
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  balance: number;
  createdAt: string;
  modifiedAt: string;
};

export type RegisterUserParams = Pick<User, 'firstName' | 'lastName' | 'password' | 'username'>;

export type BankAccount = {
  id: string;
  uuid: string;
  userId: string;
  bankName: string;
  accountNumber: string;
  routingNumber: string;
  isDeleted: boolean;
  createdAt: string;
};

export type CreateBankAccountResponse = {
  data: {
    createBankAccount: BankAccount;
  };
};

export type LoginResponse = {
  user: User;
};

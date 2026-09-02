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

export type RegistrationResponse = {
  user: User;
};

export type LoginParams = Pick<User, 'username' | 'password'>;

export type LoginResponse = {
  user: User;
};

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

export type CreateBankAccountParams = Pick<BankAccount, 'bankName' | 'accountNumber' | 'routingNumber'>;

export type CreateBankAccountResponse = GraphQLResponse<{
  createBankAccount: BankAccount;
}>;

export type GraphQLError = {
  message: string;
  locations?: { line: number; column: number }[];
  path?: string[];
};

export type GraphQLResponse<TData> = {
  data: TData | null;
  errors?: GraphQLError[];
};

/**
 * Перехваченный сетевой журнал: REST PATCH-запрос и код его ответа.
 * Наполняется фикстурой-слушателем событий страницы до начала сценария.
 */
export type ProfilePatchRequest = {
  /** HTTP-метод запроса */
  method: string;
  /** Полный URL запроса */
  url: string;
  /** Код HTTP-ответа */
  status: number;
  /** Полезное тело запроса */
  body: Record<string, unknown>;
};

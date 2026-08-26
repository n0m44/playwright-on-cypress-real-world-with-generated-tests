import { expect } from '@playwright/test';
import BaseApiWrapper from './BaseApiWrapper';
import { CreateBankAccountResponse, GraphQLError } from './types';

/**
 * Класс-обёртка для работы с API банковских счетов.
 * Наследует базовый функционал из BaseApiWrapper.
 */
class BankAccountApiWrapper extends BaseApiWrapper {
  /** Путь к GraphQL-эндпоинту */
  private readonly apiPath = '/graphql';

  /**
   * Создаёт банковский счёт через GraphQL-мутацию.
   * Выполняется от лица аутентифицированной сессии api-контекста.
   *
   * @param params - параметры создаваемого счёта:
   *   - accountNumber: номер счёта
   *   - bankName: название банка
   *   - routingNumber: маршрутный номер
   * @returns Promise с типизированным ответом CreateBankAccountResponse
   * @throws Ошибку assertions, если HTTP-статус не 2xx или GraphQL вернул errors.
   */
  public async createBankAccount(params: {
    accountNumber: string;
    bankName: string;
    routingNumber: string;
  }): Promise<CreateBankAccountResponse> {
    const response = await this.request.post(this.apiPath, {
      data: {
        operationName: 'CreateBankAccount',
        query:
          '\n  mutation CreateBankAccount($bankName: String!, $accountNumber: String!, $routingNumber: String!) {\n    createBankAccount(\n      bankName: $bankName\n      accountNumber: $accountNumber\n      routingNumber: $routingNumber\n    ) {\n      id\n      uuid\n      userId\n      bankName\n      accountNumber\n      routingNumber\n      isDeleted\n      createdAt\n    }\n  }\n',
        variables: {
          ...params,
        },
      },
    });

    await expect(response).toBeOK();
    const body: CreateBankAccountResponse = await response.json();
    this.assertGraphQlErrors(body.errors);
    expect(body.data?.createBankAccount, 'createBankAccount должен вернуть созданный счёт').toBeTruthy();
    return body;
  }

  /**
   * Проверяет отсутствие GraphQL-ошибок в ответе мутации.
   *
   * @param errors - поле errors GraphQL-ответа (если есть).
   * @throws Ошибку assertions с сообщениями GraphQL-ошибок.
   */
  private assertGraphQlErrors(errors?: GraphQLError[]): void {
    expect(errors ?? [], 'GraphQL-запрос не должен возвращать errors').toEqual([]);
  }
}

export default BankAccountApiWrapper;

import BaseApiWrapper from './BaseApiWrapper';
import { CreateBankAccountResponse } from './types';

/**
 * Класс-обёртка для работы с API банковских счетов.
 * Наследует базовый функционал из BaseApiWrapper.
 */
class BankAccountApiWrapper extends BaseApiWrapper {
  /** Путь к GraphQL-эндпоинту */
  private readonly apiPath = '/graphql';

  /**
   * Создаёт банковский счёт через GraphQL-мутацию.
   *
   * @param params - параметры создаваемого счёта:
   *   - accountNumber: номер счёта
   *   - bankName: название банка
   *   - routingNumber: маршрутный номер
   *   - userId: идентификатор пользователя (не используется в мутации, но передаётся)
   * @returns Promise с типизированным ответом CreateBankAccountResponse
   */
  public async createBankAccount(params: {
    accountNumber: string;
    bankName: string;
    routingNumber: string;
    userId: string;
  }): Promise<CreateBankAccountResponse> {
    const response = await this.page.request.post(this.apiPath, {
      data: {
        operationName: 'CreateBankAccount',
        query:
          '\n  mutation CreateBankAccount($bankName: String!, $accountNumber: String!, $routingNumber: String!) {\n    createBankAccount(\n      bankName: $bankName\n      accountNumber: $accountNumber\n      routingNumber: $routingNumber\n    ) {\n      id\n      uuid\n      userId\n      bankName\n      accountNumber\n      routingNumber\n      isDeleted\n      createdAt\n    }\n  }\n',
        variables: {
          ...params,
        },
      },
    });

    // Возвращаем распарсенный JSON-ответ
    return response.json();
  }
}

export default BankAccountApiWrapper;

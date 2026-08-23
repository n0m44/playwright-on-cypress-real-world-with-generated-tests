import BaseApiWrapper from './BaseApiWrapper';
import { CreateBankAccountResponse } from './types';

class BankAccountApiWrapper extends BaseApiWrapper {
  private readonly apiPath = '/graphql';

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

    return response.json();
  }
}

export default BankAccountApiWrapper;

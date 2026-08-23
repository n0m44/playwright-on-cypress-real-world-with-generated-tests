import BaseApiWrapper from './BaseApiWrapper';
import { RegisterUserParams, User } from './types';

class UsersApiWrapper extends BaseApiWrapper {
  private readonly apiPath = '/users';

  public async registration(params: RegisterUserParams): Promise<User> {
    const response = await this.page.request.post(this.apiPath, {
      data: {
        ...params,
        confirmPassword: params.password,
      },
    });

    return await response.json();
  }
}

export default UsersApiWrapper;

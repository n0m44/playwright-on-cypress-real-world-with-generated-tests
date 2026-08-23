import BaseApiWrapper from './BaseApiWrapper';
import { RegisterUserParams, User } from './types';

/**
 * Класс-обёртка для работы с API пользователей.
 * Наследует базовый функционал из BaseApiWrapper.
 */
class UsersApiWrapper extends BaseApiWrapper {
  /** Базовый путь для эндпоинтов пользователей */
  private readonly apiPath = '/users';

  /**
   * Регистрирует нового пользователя.
   *
   * @param params - параметры регистрации (RegisterUserParams).
   * @returns Promise с типизированным объектом User.
   */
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

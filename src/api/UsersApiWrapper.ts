import BaseApiWrapper from './BaseApiWrapper';
import { LoginResponse, RegisterUserParams, User } from './types';

/**
 * Класс-обёртка для работы с API пользователей.
 * Наследует базовый функционал из BaseApiWrapper.
 */
class UsersApiWrapper extends BaseApiWrapper {
  /** Базовый путь для эндпоинтов пользователей */
  private readonly apiPath = '/users';

  /** Путь к эндпоинту аутентификации */
  private readonly loginPath = '/login';

  /**
   * Регистрирует нового пользователя.
   *
   * @param params - параметры регистрации (RegisterUserParams).
   * @returns Promise с типизированным объектом User.
   */
  public async registration(params: RegisterUserParams): Promise<User> {
    const response = await this.request.post(this.apiPath, {
      data: {
        ...params,
        confirmPassword: params.password,
      },
    });

    return await response.json();
  }

  /**
   * Аутентифицирует пользователя и аутентифицирует текущий API-контекст
   * (сохраняет cookie сессии для последующих запросов, например GraphQL-мутаций).
   *
   * @param params - параметры аутентификации (RegisterUserParams).
   * @returns Promise с типизированным ответом LoginResponse.
   */
  public async login(params: RegisterUserParams): Promise<LoginResponse> {
    const response = await this.request.post(this.loginPath, {
      data: {
        username: params.username,
        password: params.password,
      },
    });

    return await response.json();
  }
}

export default UsersApiWrapper;

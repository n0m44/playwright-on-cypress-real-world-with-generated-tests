import BaseApiWrapper from './BaseApiWrapper';
import { expect } from '@playwright/test';
import { LoginParams, LoginResponse, RegisterUserParams, RegistrationResponse } from './types';

/**
 * Класс-обёртка для работы с API пользователей.
 * Наследует базовый функционал из BaseApiWrapper.
 */
class UsersApiWrapper extends BaseApiWrapper {
  /** Базовый путь для эндпоинтов пользователей */
  private readonly apiPath = '/users';

  /** Путь к эндпоинту аутентификации (создаёт сессию в cookie-jar контекста) */
  private readonly loginPath = '/login';

  /**
   * Регистрирует нового пользователя.
   *
   * @param params - параметры регистрации (RegisterUserParams).
   * @returns Promise с типизированным объектом User.
   * @throws Ошибку assertions, если HTTP-статус не 2xx или в теле нет user.
   */
  public async registration(params: RegisterUserParams): Promise<RegistrationResponse['user']> {
    const response = await this.request.post(this.apiPath, {
      data: {
        ...params,
        confirmPassword: params.password,
      },
    });

    await expect(response).toBeOK();
    const body: RegistrationResponse = await response.json();
    expect(body.user, 'Регистрация должна вернуть пользователя').toBeTruthy();
    return body.user;
  }

  /**
   * Аутентифицирует пользователя и создаёт серверную сессию.
   * Set-Cookie сохраняется в cookie-jar api-контекста, поэтому последующие
   * запросы (например, GraphQL-мутации) выполняются авторизованно.
   *
   * @param params - параметры аутентификации (LoginParams).
   * @returns Promise с типизированным объектом User.
   * @throws Ошибку assertions, если HTTP-статус не 2xx или в теле нет user.
   */
  public async login(params: LoginParams): Promise<LoginResponse['user']> {
    const response = await this.request.post(this.loginPath, {
      data: params,
    });

    await expect(response).toBeOK();
    const body: LoginResponse = await response.json();
    expect(body.user, 'Логин должен вернуть пользователя').toBeTruthy();
    return body.user;
  }
}

export default UsersApiWrapper;

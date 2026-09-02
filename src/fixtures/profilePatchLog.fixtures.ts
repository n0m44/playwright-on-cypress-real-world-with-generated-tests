import { test as base } from '@playwright/test';
import { ProfilePatchRequest } from '../api/types';
import { ProfilePatchLog } from './types';

/**
 * Фикстура сетевого журнала PATCH-запросов обновления профиля:
 * слушатель событий страницы регистрируется до начала пользовательского
 * сценария и собирает запросы + коды ответов, чтобы should-метод страницы
 * мог проверить факт, метод, URL, тело и код 204 после нажатия Save.
 */
export const profilePatchLogTest = base.extend<ProfilePatchLog>({
  profilePatchRequests: async ({ page }, use) => {
    const patchRequests: ProfilePatchRequest[] = [];

    page.on('requestfinished', async (request) => {
      if (request.method() !== 'PATCH') {
        return;
      }

      const postData = request.postData();
      patchRequests.push({
        method: request.method(),
        url: request.url(),
        status: (await request.response())?.status() ?? 0,
        body: postData ? (JSON.parse(postData) as Record<string, unknown>) : {},
      });
    });

    await use(patchRequests);
  },
});

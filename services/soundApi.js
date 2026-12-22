
const API_URL = process.env.EXPO_PUBLIC_API_URL;

async function request(endpoint = '') {
  if (!API_URL) {
    throw new Error(
      'Не указан адрес API. Проверь файл .env'
    );
  }

  const response = await fetch(
    `${API_URL}/api/sounds${endpoint}`,
    {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || 'Ошибка при запросе к API'
    );
  }

  return result.data;
}

export const soundApi = {
  getAll: () => request(),

  getById: (id) =>
    request(`?id=${encodeURIComponent(id)}`),
};

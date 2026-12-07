export interface AuthUser {
  ID: number;
  Name: string;
  Token: string;
}

export function apiUrl(path: string): string {
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  if (!serverUrl) {
    throw new Error('VITE_SERVER_URL is not configured');
  }

  return `${serverUrl.replace(/\/+$/, '')}/api/${path}`;
}

export async function readApiResponse<T>(
  response: Response,
  fallbackMessage: string,
): Promise<T> {
  const result: unknown = await response.json();
  if (!response.ok) {
    const message =
      typeof result === 'object' &&
      result !== null &&
      'message' in result &&
      typeof result.message === 'string'
        ? result.message
        : fallbackMessage;
    throw new Error(message);
  }

  return result as T;
}

import axios from 'axios';

/** Public fake REST API (https://dummyjson.com). Writes are simulated, not persisted. */
export const API_BASE_URL = 'https://dummyjson.com';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

/** True when a request was aborted through an AbortController signal. */
export function isRequestCancelled(error: unknown): boolean {
  return axios.isCancel(error);
}

/** Turns any thrown value into a message that is safe to show to the user. */
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return 'The request timed out. Please try again.';
    }
    if (!error.response) {
      return 'Network error. Check your internet connection.';
    }
    const serverMessage = (error.response.data as { message?: string } | undefined)?.message;
    return serverMessage ?? `Request failed with status ${error.response.status}.`;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'Something went wrong.';
}

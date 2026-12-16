import type { User } from '../types';
import { apiClient } from './apiClient';

interface UserSearchResponse {
  users: User[];
  total: number;
}

const USER_FIELDS = 'firstName,lastName,email,image,role,company';

/** GET /users/search?q=... Pass an AbortSignal so stale searches can be cancelled. */
export async function searchUsers(query: string, signal?: AbortSignal): Promise<User[]> {
  const response = await apiClient.get<UserSearchResponse>('/users/search', {
    params: { q: query, limit: 30, select: USER_FIELDS },
    signal,
  });
  return response.data.users;
}

/** GET /users/:id */
export async function getUserById(userId: number, signal?: AbortSignal): Promise<User> {
  const response = await apiClient.get<User>(`/users/${userId}`, { signal });
  return response.data;
}

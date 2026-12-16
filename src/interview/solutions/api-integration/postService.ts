import { apiClient } from '../../../services/apiClient';
import type { Post } from '../../../types';

export interface PostInput {
  title: string;
  body: string;
  userId: number;
}

interface PostListResponse {
  posts: Post[];
  total: number;
}

export interface GetPostsOptions {
  /** Hit DummyJSON's /http/500 endpoint instead, to practise error handling. */
  simulateError?: boolean;
  /** Server-side delay in ms (DummyJSON `delay` param), so there is time to press Cancel. */
  delayMs?: number;
}

/** GET /posts */
export async function getPosts(signal?: AbortSignal, options: GetPostsOptions = {}): Promise<Post[]> {
  const { simulateError = false, delayMs = 1500 } = options;
  const url = simulateError ? '/http/500/Simulated server error' : '/posts';
  const response = await apiClient.get<PostListResponse>(url, {
    params: { limit: 10, select: 'title,body,userId', delay: delayMs },
    signal,
  });
  return response.data.posts;
}

/** POST /posts/add */
export async function createPost(input: PostInput): Promise<Post> {
  const response = await apiClient.post<Post>('/posts/add', input);
  return response.data;
}

/** PUT /posts/:id */
export async function updatePost(postId: number, changes: Partial<PostInput>): Promise<Post> {
  const response = await apiClient.put<Post>(`/posts/${postId}`, changes);
  return response.data;
}

/** DELETE /posts/:id */
export async function deletePost(postId: number): Promise<void> {
  await apiClient.delete(`/posts/${postId}`);
}

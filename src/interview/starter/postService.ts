/**
 * TASK 6: YOUR service layer. Implement these with the shared axios instance.
 * Keep the signatures: the tests mock this module and the screen must call these functions.
 *
 *   import { apiClient } from '../../services/apiClient';   // baseURL https://dummyjson.com
 *
 *   GET    /posts?limit=10&delay=1500     -> { posts: Post[] }
 *   POST   /posts/add      body PostInput -> Post   (id is always 252: not persisted!)
 *   PUT    /posts/:id      body partial   -> Post
 *   DELETE /posts/:id                     -> Post (with isDeleted: true)
 *   GET    /http/500/...                  -> always fails with a 500 (useful for error handling)
 */
import type { Post } from '../../types';

export interface PostInput {
  title: string;
  body: string;
  userId: number;
}

export interface GetPostsOptions {
  simulateError?: boolean;
  delayMs?: number;
}

export async function getPosts(_signal?: AbortSignal, _options: GetPostsOptions = {}): Promise<Post[]> {
  throw new Error('TODO: implement getPosts');
}

export async function createPost(_input: PostInput): Promise<Post> {
  throw new Error('TODO: implement createPost');
}

export async function updatePost(_postId: number, _changes: Partial<PostInput>): Promise<Post> {
  throw new Error('TODO: implement updatePost');
}

export async function deletePost(_postId: number): Promise<void> {
  throw new Error('TODO: implement deletePost');
}

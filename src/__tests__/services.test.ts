import axios, { AxiosError, AxiosHeaders, type AxiosResponse } from 'axios';

import * as postService from '../interview/solutions/api-integration/postService';
import { apiClient, getErrorMessage, isRequestCancelled } from '../services/apiClient';
import { getProducts } from '../services/productService';
import { searchUsers } from '../services/userService';

/** Minimal successful axios response. */
function response<T>(data: T): AxiosResponse<T> {
  return { data, status: 200, statusText: 'OK', headers: {}, config: { headers: new AxiosHeaders() } };
}

describe('Service layer (API mocking with jest.spyOn on the axios instance)', () => {
  afterEach(() => jest.restoreAllMocks());

  it('getProducts calls GET /products with params and unwraps the list', async () => {
    const get = jest.spyOn(apiClient, 'get').mockResolvedValue(response({ products: [{ id: 1 }], total: 1 }));

    const products = await getProducts();

    expect(products).toEqual([{ id: 1 }]);
    expect(get).toHaveBeenCalledWith('/products', expect.objectContaining({ params: expect.objectContaining({ limit: 100 }) }));
  });

  it('searchUsers forwards the query and the abort signal', async () => {
    const get = jest.spyOn(apiClient, 'get').mockResolvedValue(response({ users: [], total: 0 }));
    const controller = new AbortController();

    await searchUsers('emi', controller.signal);

    expect(get).toHaveBeenCalledWith(
      '/users/search',
      expect.objectContaining({ params: expect.objectContaining({ q: 'emi' }), signal: controller.signal }),
    );
  });

  it('postService uses the right HTTP verbs and URLs', async () => {
    const post = jest.spyOn(apiClient, 'post').mockResolvedValue(response({ id: 252 }));
    const put = jest.spyOn(apiClient, 'put').mockResolvedValue(response({ id: 1 }));
    const del = jest.spyOn(apiClient, 'delete').mockResolvedValue(response({ id: 1, isDeleted: true }));

    await postService.createPost({ title: 'T', body: 'B', userId: 1 });
    await postService.updatePost(1, { title: 'New' });
    await postService.deletePost(1);

    expect(post).toHaveBeenCalledWith('/posts/add', { title: 'T', body: 'B', userId: 1 });
    expect(put).toHaveBeenCalledWith('/posts/1', { title: 'New' });
    expect(del).toHaveBeenCalledWith('/posts/1');
  });
});

describe('getErrorMessage / isRequestCancelled', () => {
  it('reads the server message from an HTTP error', () => {
    const error = new AxiosError('Request failed', 'ERR_BAD_RESPONSE', undefined, undefined, {
      ...response({ message: 'Product not found' }),
      status: 404,
    });
    expect(getErrorMessage(error)).toBe('Product not found');
  });

  it('explains network errors and timeouts', () => {
    expect(getErrorMessage(new AxiosError('Network Error', 'ERR_NETWORK'))).toBe(
      'Network error. Check your internet connection.',
    );
    expect(getErrorMessage(new AxiosError('timeout', 'ECONNABORTED'))).toBe('The request timed out. Please try again.');
  });

  it('recognises cancellations', () => {
    expect(isRequestCancelled(new axios.CanceledError())).toBe(true);
    expect(isRequestCancelled(new Error('nope'))).toBe(false);
  });
});

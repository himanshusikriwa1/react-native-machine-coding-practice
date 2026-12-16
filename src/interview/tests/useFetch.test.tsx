import { renderHook, waitFor, act } from '@testing-library/react-native';
import axios, { type AxiosResponse } from 'axios';

import { apiClient } from '../../services/apiClient';
import { pickImplementation } from '../../test-utils/render';
import { useFetch as useFetchSolution } from '../solutions/use-fetch/useFetch';
import { useFetch as useFetchStarter } from '../starter/useFetch';

const useFetch = pickImplementation(useFetchSolution, useFetchStarter);

function okResponse<T>(data: T): AxiosResponse<T> {
  return { data, status: 200, statusText: 'OK', headers: {}, config: { headers: {} } } as AxiosResponse<T>;
}

describe('Drill: useFetch (hook test with a mocked axios instance)', () => {
  let getSpy: jest.SpiedFunction<typeof apiClient.get>;

  beforeEach(() => {
    getSpy = jest.spyOn(apiClient, 'get');
  });

  afterEach(() => getSpy.mockRestore());

  it('loads data', async () => {
    getSpy.mockResolvedValue(okResponse({ quote: 'Hello' }));
    const { result } = await renderHook(() => useFetch<{ quote: string }>('/quotes/random'));

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.data).toEqual({ quote: 'Hello' });
    expect(result.current.error).toBeNull();
    expect(getSpy).toHaveBeenCalledWith('/quotes/random', expect.objectContaining({ signal: expect.any(Object) }));
  });

  it('exposes a readable error', async () => {
    getSpy.mockRejectedValue(new Error('Boom'));
    const { result } = await renderHook(() => useFetch('/quotes/random'));

    await waitFor(() => expect(result.current.error).toBe('Boom'));
    expect(result.current.isLoading).toBe(false);
  });

  it('does nothing for a null url', async () => {
    const { result } = await renderHook(() => useFetch(null));

    expect(result.current.isLoading).toBe(false);
    expect(getSpy).not.toHaveBeenCalled();
  });

  it('refetches on demand', async () => {
    getSpy.mockResolvedValueOnce(okResponse({ n: 1 })).mockResolvedValueOnce(okResponse({ n: 2 }));
    const { result } = await renderHook(() => useFetch<{ n: number }>('/quotes/random'));
    await waitFor(() => expect(result.current.data).toEqual({ n: 1 }));

    await act(async () => result.current.refetch());

    await waitFor(() => expect(result.current.data).toEqual({ n: 2 }));
    expect(getSpy).toHaveBeenCalledTimes(2);
  });

  it('aborts the request on unmount and does not report it as an error', async () => {
    let receivedSignal: AbortSignal | undefined;
    getSpy.mockImplementation(
      (_url, config) =>
        new Promise((_resolve, reject) => {
          receivedSignal = config?.signal as AbortSignal;
          receivedSignal.addEventListener('abort', () => reject(new axios.CanceledError()));
        }),
    );
    const { result, unmount } = await renderHook(() => useFetch('/slow'));

    await unmount();

    expect(receivedSignal?.aborted).toBe(true);
    expect(result.current.error).toBeNull();
  });
});

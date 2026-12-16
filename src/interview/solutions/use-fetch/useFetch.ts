import { useCallback, useEffect, useState } from 'react';

import { apiClient, getErrorMessage, isRequestCancelled } from '../../../services/apiClient';

export interface FetchState<T> {
  data: T | null;
  error: string | null;
  isLoading: boolean;
  refetch: () => void;
}

/**
 * Generic GET hook. Pass `null` to skip fetching.
 * Aborts the previous request when the url changes or the component unmounts.
 */
export function useFetch<T>(url: string | null): FetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(url !== null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (url === null) {
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    apiClient
      .get<T>(url, { signal: controller.signal })
      .then((response) => setData(response.data))
      .catch((requestError) => {
        if (!isRequestCancelled(requestError)) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [url, reloadKey]);

  const refetch = useCallback(() => setReloadKey((key) => key + 1), []);

  return { data, error, isLoading, refetch };
}

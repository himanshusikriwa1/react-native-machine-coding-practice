import { useCallback, useEffect, useRef, useState } from 'react';

import { getErrorMessage } from '../../../services/apiClient';
import type { CursorPage } from '../../../types';

type LoadMode = 'initial' | 'more' | 'refresh';

export interface CursorPagination<T> {
  items: T[];
  hasMore: boolean;
  error: string | null;
  isInitialLoading: boolean;
  isLoadingMore: boolean;
  isRefreshing: boolean;
  loadMore: () => void;
  refresh: () => void;
  retry: () => void;
}

/**
 * Generic cursor pagination.
 * - `inFlightRef` blocks duplicate requests (onEndReached fires many times while scrolling).
 * - Cursor and hasMore live in refs, so `loadMore` stays stable and never reads stale state.
 */
export function useCursorPagination<T>(
  fetchPage: (cursor: string | null) => Promise<CursorPage<T>>,
): CursorPagination<T> {
  const [items, setItems] = useState<T[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loadingMode, setLoadingMode] = useState<LoadMode | null>('initial');

  const inFlightRef = useRef(false);
  const nextCursorRef = useRef<string | null>(null);
  const hasMoreRef = useRef(true);
  const isMountedRef = useRef(true);
  const fetchPageRef = useRef(fetchPage);
  fetchPageRef.current = fetchPage;

  const loadPage = useCallback(async (mode: LoadMode) => {
    if (inFlightRef.current) return;
    if (mode === 'more' && !hasMoreRef.current) return;

    inFlightRef.current = true;
    setLoadingMode(mode);
    setError(null);

    try {
      const cursor = mode === 'more' ? nextCursorRef.current : null;
      const page = await fetchPageRef.current(cursor);
      if (!isMountedRef.current) return;

      nextCursorRef.current = page.nextCursor;
      hasMoreRef.current = page.hasMore;
      setHasMore(page.hasMore);
      setItems((previous) => (mode === 'more' ? [...previous, ...page.items] : page.items));
    } catch (requestError) {
      if (isMountedRef.current) setError(getErrorMessage(requestError));
    } finally {
      inFlightRef.current = false;
      if (isMountedRef.current) setLoadingMode(null);
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    loadPage('initial');
    return () => {
      isMountedRef.current = false;
    };
  }, [loadPage]);

  const loadMore = useCallback(() => {
    loadPage('more');
  }, [loadPage]);

  const refresh = useCallback(() => {
    loadPage('refresh');
  }, [loadPage]);

  const retry = useCallback(() => {
    loadPage(items.length === 0 ? 'initial' : 'more');
  }, [loadPage, items.length]);

  return {
    items,
    hasMore,
    error,
    isInitialLoading: loadingMode === 'initial',
    isLoadingMore: loadingMode === 'more',
    isRefreshing: loadingMode === 'refresh',
    loadMore,
    refresh,
    retry,
  };
}

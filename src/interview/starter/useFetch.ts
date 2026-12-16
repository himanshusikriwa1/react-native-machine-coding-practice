/**
 * DRILL: Build a useFetch custom hook   (Medium · 25 min)
 * Grade it with:  npm run test:starter -- useFetch
 *
 * Contract (the tests call this hook directly with renderHook):
 *   const { data, error, isLoading, refetch } = useFetch<T>(url | null)
 *   - GET `url` with apiClient (services/apiClient) and pass an AbortController signal
 *   - url === null -> no request, isLoading false
 *   - error: a readable string (use getErrorMessage), cancellations are not errors
 *   - refetch(): repeats the request
 *   - abort the request on unmount / url change
 */
// import { useCallback, useEffect, useState } from 'react';
// import { apiClient, getErrorMessage, isRequestCancelled } from '../../services/apiClient';

export interface FetchState<T> {
  data: T | null;
  error: string | null;
  isLoading: boolean;
  refetch: () => void;
}

export function useFetch<T>(_url: string | null): FetchState<T> {
  // TODO: implement
  return { data: null, error: null, isLoading: false, refetch: () => {} };
}

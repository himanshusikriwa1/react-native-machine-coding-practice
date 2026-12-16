import type { ComponentType } from 'react';

import type { ExerciseId } from '../types';
import ApiIntegrationStarter from './ApiIntegrationStarter';
import ContactsStarter from './ContactsStarter';
import DebouncedSearchStarter from './DebouncedSearchStarter';
import EmployeeCrudStarter from './EmployeeCrudStarter';
import ErrorBoundaryStarter from './ErrorBoundaryStarter';
import InfiniteScrollStarter from './InfiniteScrollStarter';
import MemoListStarter from './MemoListStarter';
import PersistedSettingsStarter from './PersistedSettingsStarter';
import ProductListStarter from './ProductListStarter';
import ReduxCartStarter from './ReduxCartStarter';
import StopwatchStarter from './StopwatchStarter';
import ThemeContextStarter from './ThemeContextStarter';
import TodoStarter from './TodoStarter';
import UseFetchStarter from './UseFetchStarter';

/** The code YOU write. The Workspace screen renders these live. */
export const STARTER_COMPONENTS: Record<ExerciseId, ComponentType> = {
  'employee-crud': EmployeeCrudStarter,
  'debounced-search': DebouncedSearchStarter,
  'infinite-scroll': InfiniteScrollStarter,
  'todo-app': TodoStarter,
  'product-listing': ProductListStarter,
  'api-integration': ApiIntegrationStarter,
  stopwatch: StopwatchStarter,
  'memo-list': MemoListStarter,
  'use-fetch': UseFetchStarter,
  'theme-context': ThemeContextStarter,
  'redux-cart': ReduxCartStarter,
  'contacts-sectionlist': ContactsStarter,
  'error-boundary': ErrorBoundaryStarter,
  'persisted-settings': PersistedSettingsStarter,
};

import type { ComponentType } from 'react';

import type { ExerciseId } from '../types';
import ApiIntegrationSolution from './api-integration/ApiIntegrationSolution';
import ContactsSolution from './contacts-sectionlist/ContactsSolution';
import DebouncedSearchSolution from './debounced-search/DebouncedSearchSolution';
import EmployeeCrudSolution from './employee-crud/EmployeeCrudSolution';
import ErrorBoundarySolution from './error-boundary/ErrorBoundarySolution';
import InfiniteScrollSolution from './infinite-scroll/InfiniteScrollSolution';
import MemoListSolution from './memo-list/MemoListSolution';
import PersistedSettingsSolution from './persisted-settings/PersistedSettingsSolution';
import ProductListSolution from './product-listing/ProductListSolution';
import ReduxCartSolution from './redux-cart/ReduxCartSolution';
import StopwatchSolution from './stopwatch/StopwatchSolution';
import ThemeContextSolution from './theme-context/ThemeContextSolution';
import TodoSolution from './todo-app/TodoSolution';
import UseFetchSolution from './use-fetch/UseFetchSolution';

/**
 * Reference solutions. Only the Solution screen imports this file, and it stays locked
 * until you turn on "Reveal solutions" in Profile.
 */
export const SOLUTION_COMPONENTS: Record<ExerciseId, ComponentType> = {
  'employee-crud': EmployeeCrudSolution,
  'debounced-search': DebouncedSearchSolution,
  'infinite-scroll': InfiniteScrollSolution,
  'todo-app': TodoSolution,
  'product-listing': ProductListSolution,
  'api-integration': ApiIntegrationSolution,
  stopwatch: StopwatchSolution,
  'memo-list': MemoListSolution,
  'use-fetch': UseFetchSolution,
  'theme-context': ThemeContextSolution,
  'redux-cart': ReduxCartSolution,
  'contacts-sectionlist': ContactsSolution,
  'error-boundary': ErrorBoundarySolution,
  'persisted-settings': PersistedSettingsSolution,
};

export const SOLUTION_FOLDERS: Record<ExerciseId, string> = {
  'employee-crud': 'src/interview/solutions/employee-crud/',
  'debounced-search': 'src/interview/solutions/debounced-search/',
  'infinite-scroll': 'src/interview/solutions/infinite-scroll/',
  'todo-app': 'src/interview/solutions/todo-app/',
  'product-listing': 'src/interview/solutions/product-listing/',
  'api-integration': 'src/interview/solutions/api-integration/',
  stopwatch: 'src/interview/solutions/stopwatch/',
  'memo-list': 'src/interview/solutions/memo-list/',
  'use-fetch': 'src/interview/solutions/use-fetch/',
  'theme-context': 'src/interview/solutions/theme-context/',
  'redux-cart': 'src/interview/solutions/redux-cart/',
  'contacts-sectionlist': 'src/interview/solutions/contacts-sectionlist/',
  'error-boundary': 'src/interview/solutions/error-boundary/',
  'persisted-settings': 'src/interview/solutions/persisted-settings/',
};

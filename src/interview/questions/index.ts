import type { Exercise, ExerciseId } from '../types';
import { apiIntegrationQuestion } from './apiIntegration';
import { debouncedSearchQuestion } from './debouncedSearch';
import { drillQuestions } from './drills';
import { employeeCrudQuestion } from './employeeCrud';
import { infiniteScrollQuestion } from './infiniteScroll';
import { productListingQuestion } from './productListing';
import { todoAppQuestion } from './todoApp';

export const TASKS: Exercise[] = [
  employeeCrudQuestion,
  debouncedSearchQuestion,
  infiniteScrollQuestion,
  todoAppQuestion,
  productListingQuestion,
  apiIntegrationQuestion,
];

export const DRILLS: Exercise[] = drillQuestions;

export const ALL_EXERCISES: Exercise[] = [...TASKS, ...DRILLS];

export function getExercise(id: ExerciseId): Exercise {
  const exercise = ALL_EXERCISES.find((item) => item.id === id);
  if (!exercise) throw new Error(`Unknown exercise: ${id}`);
  return exercise;
}

/** Which exercise practises which concept: shown on the dashboard. */
export const CONCEPT_MAP: { concept: string; exerciseIds: ExerciseId[] }[] = [
  { concept: 'useState', exerciseIds: ['employee-crud', 'todo-app', 'stopwatch'] },
  { concept: 'useEffect', exerciseIds: ['debounced-search', 'stopwatch', 'persisted-settings'] },
  { concept: 'useMemo', exerciseIds: ['product-listing', 'memo-list', 'employee-crud'] },
  { concept: 'useCallback', exerciseIds: ['memo-list', 'infinite-scroll'] },
  { concept: 'useRef', exerciseIds: ['stopwatch', 'infinite-scroll', 'api-integration'] },
  { concept: 'Custom hooks', exerciseIds: ['use-fetch', 'debounced-search', 'infinite-scroll'] },
  { concept: 'Context API', exerciseIds: ['theme-context'] },
  { concept: 'Redux Toolkit', exerciseIds: ['redux-cart'] },
  { concept: 'FlatList optimization', exerciseIds: ['infinite-scroll', 'memo-list'] },
  { concept: 'SectionList', exerciseIds: ['contacts-sectionlist'] },
  { concept: 'React.memo', exerciseIds: ['memo-list', 'employee-crud'] },
  { concept: 'Navigation', exerciseIds: ['product-listing'] },
  { concept: 'API integration', exerciseIds: ['api-integration', 'debounced-search', 'use-fetch'] },
  { concept: 'Error boundaries', exerciseIds: ['error-boundary'] },
  { concept: 'AsyncStorage', exerciseIds: ['todo-app', 'persisted-settings'] },
  { concept: 'Performance', exerciseIds: ['memo-list', 'infinite-scroll'] },
];

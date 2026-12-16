export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type TaskId =
  | 'employee-crud'
  | 'debounced-search'
  | 'infinite-scroll'
  | 'todo-app'
  | 'product-listing'
  | 'api-integration';

export type DrillId =
  | 'stopwatch'
  | 'memo-list'
  | 'use-fetch'
  | 'theme-context'
  | 'redux-cart'
  | 'contacts-sectionlist'
  | 'error-boundary'
  | 'persisted-settings';

export type ExerciseId = TaskId | DrillId;

/** One interview question: everything shown on the brief screen. */
export interface Exercise {
  id: ExerciseId;
  kind: 'task' | 'drill';
  title: string;
  /** Name of the finished "reference app" screen for this exercise. */
  screenName: string;
  summary: string;
  difficulty: Difficulty;
  timeLimitMinutes: number;
  concepts: string[];
  problemStatement: string;
  requirements: string[];
  expectedOutput: string[];
  sampleData: string;
  /** Labels / placeholders / testIDs the automated tests rely on. Keep these exact. */
  testContract: string[];
  hints: string[];
  starterFile: string;
  testFile: string;
}

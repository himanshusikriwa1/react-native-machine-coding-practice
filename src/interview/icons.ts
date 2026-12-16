import {
  Contact,
  Gauge,
  Infinity as InfinityIcon,
  ListTodo,
  Moon,
  Network,
  Package,
  Save,
  Search,
  ShieldAlert,
  ShoppingCart,
  Timer,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react-native';

import type { ExerciseId } from './types';

export const EXERCISE_ICONS: Record<ExerciseId, LucideIcon> = {
  'employee-crud': Users,
  'debounced-search': Search,
  'infinite-scroll': InfinityIcon,
  'todo-app': ListTodo,
  'product-listing': Package,
  'api-integration': Network,
  stopwatch: Timer,
  'memo-list': Gauge,
  'use-fetch': Zap,
  'theme-context': Moon,
  'redux-cart': ShoppingCart,
  'contacts-sectionlist': Contact,
  'error-boundary': ShieldAlert,
  'persisted-settings': Save,
};

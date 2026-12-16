import type { Exercise } from '../types';

export const todoAppQuestion: Exercise = {
  id: 'todo-app',
  kind: 'task',
  title: 'Todo Application',
  screenName: 'Todo Management',
  summary: 'Add, edit, complete, filter and delete tasks, persisted with AsyncStorage.',
  difficulty: 'Easy',
  timeLimitMinutes: 40,
  concepts: ['useState', 'useEffect', 'AsyncStorage', 'useMemo', 'FlatList'],
  problemStatement:
    'Build a todo list that survives an app restart. Users can add tasks, rename them, mark them as completed, ' +
    'delete them and filter the list by status. Data is stored on the device with AsyncStorage.',
  requirements: [
    'Input with placeholder "What needs to be done?" and an "Add" button; submitting from the keyboard also adds.',
    'Reject empty or whitespace titles with "Task title cannot be empty".',
    'Newest task first. Tapping the checkbox ("Toggle <title>") toggles completed; completed tasks are struck through.',
    'Edit a task inline ("Edit <title>" → input testID "todo-edit-input" → "Save").',
    'Delete a task ("Delete <title>").',
    'Filter with "All", "Pending" and "Completed"; show a matching empty state for each.',
    'Show a counter such as "2 left · 1 done".',
    'Persist todos in AsyncStorage under "@practice/todos" and restore them on mount, without overwriting saved data before it has loaded.',
  ],
  expectedOutput: [
    'Add "Buy milk" and "Walk dog" → both listed, "2 left · 0 done".',
    'Toggle "Buy milk" → struck through, "1 left · 1 done"; the "Completed" filter shows only it.',
    'Reload the app (press r in the Expo terminal): the tasks are still there.',
  ],
  sampleData: `// Stored value of AsyncStorage key "@practice/todos"
[
  { "id": "lq2x-1a2b", "title": "Buy milk", "completed": true,  "createdAt": 1765800000000 },
  { "id": "lq2y-3c4d", "title": "Walk dog", "completed": false, "createdAt": 1765800100000 }
]`,
  testContract: [
    'Input placeholder: "What needs to be done?"; button "Add"',
    'Error: "Task title cannot be empty"',
    'Checkbox accessibilityLabel "Toggle <title>" with accessibilityState.checked',
    'Edit: "Edit <title>" → testID "todo-edit-input" → "Save"; Delete: "Delete <title>"',
    'Filters: "All", "Pending", "Completed"',
    'Storage key: "@practice/todos" (JSON array of Todo)',
  ],
  hints: [
    'Use a hydrated flag: load in one effect, save in another effect that returns early until loaded.',
    'Derive the filtered list with useMemo; keep only one source of truth (the todos array).',
    'Wrap toggle/delete handlers in useCallback and the row in React.memo.',
  ],
  starterFile: 'src/interview/starter/TodoStarter.tsx',
  testFile: 'src/interview/tests/todoApp.test.tsx',
};

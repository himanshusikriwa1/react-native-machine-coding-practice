import type { Exercise } from '../types';

export const debouncedSearchQuestion: Exercise = {
  id: 'debounced-search',
  kind: 'task',
  title: 'Debounced Search & Filters',
  screenName: 'Search and Filters',
  summary: 'Search users through an API with a 500 ms debounce, cancellation and role filters.',
  difficulty: 'Medium',
  timeLimitMinutes: 45,
  concepts: ['Custom hooks', 'useEffect cleanup', 'API integration', 'AbortController', 'useMemo'],
  problemStatement:
    'Build a user search screen backed by the DummyJSON API. The API must not be called on every keystroke: ' +
    'wait until the user has stopped typing for 500 ms. Handle loading, empty and error states, and make sure ' +
    'a slow old response can never overwrite a newer one.',
  requirements: [
    'Search input with placeholder "Search users".',
    'Implement and use a reusable useDebounce(value, delay) hook with a 500 ms delay.',
    'Do not call the API for an empty or whitespace-only query; show "Start typing to search users".',
    'Show a loading indicator (testID "search-loading") while the request is in flight.',
    'Render results in a FlatList showing "<firstName> <lastName>" and email.',
    'Empty state when nothing matches: No users match “<query>”.',
    'Show a readable error message and a "Retry" button on failure.',
    'Abort the previous request when the query changes (AbortController); ignore cancelled requests.',
    'Bonus: role filter chips (All / Admin / Moderator / User) filtering the results client-side.',
  ],
  expectedOutput: [
    'Typing "e", "em", "emi" quickly triggers exactly ONE request, for "emi", 500 ms after the last keystroke.',
    'Results such as "Emily Johnson · emily.johnson@x.dummyjson.com".',
    'Turning off Wi-Fi and searching shows "Network error. Check your internet connection." and Retry.',
  ],
  sampleData: `GET https://dummyjson.com/users/search?q=emi&limit=30&select=firstName,lastName,email,image,role,company
{
  "users": [
    { "id": 1, "firstName": "Emily", "lastName": "Johnson",
      "email": "emily.johnson@x.dummyjson.com", "role": "admin",
      "image": "https://dummyjson.com/icon/emilys/128",
      "company": { "title": "Sales Manager", ... } }
  ],
  "total": 1
}`,
  testContract: [
    'Search placeholder: "Search users"',
    'Loading indicator testID: "search-loading"',
    'Idle text: "Start typing to search users"',
    'Error retry button text: "Retry"',
    'Calls searchUsers(query, signal) from src/services/userService (mocked in tests)',
  ],
  hints: [
    'useDebounce = useState + useEffect with setTimeout and a clearTimeout cleanup.',
    'Put the request in a useEffect that depends on the debounced query; abort in the cleanup.',
    'A retry can be a counter in state that you add to the effect dependencies.',
  ],
  starterFile: 'src/interview/starter/DebouncedSearchStarter.tsx',
  testFile: 'src/interview/tests/debouncedSearch.test.tsx',
};

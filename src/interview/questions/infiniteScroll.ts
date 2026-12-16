import type { Exercise } from '../types';

export const infiniteScrollQuestion: Exercise = {
  id: 'infinite-scroll',
  kind: 'task',
  title: 'Infinite Scrolling (Cursor Pagination)',
  screenName: 'Infinite Scrolling',
  summary: 'Cursor-paginated feed with load-more, duplicate-call guard, refresh and retry.',
  difficulty: 'Hard',
  timeLimitMinutes: 45,
  concepts: ['FlatList optimization', 'useRef', 'useCallback', 'Custom hooks', 'Pagination'],
  problemStatement:
    'Render a long activity feed that is served page by page by a cursor-based API. Load the first page on ' +
    'mount, load the next page when the user nears the end of the list, and support pull-to-refresh. ' +
    'FlatList calls onEndReached many times in a row: your implementation must never send duplicate requests.',
  requirements: [
    'Load the first page with cursor = null on mount and show a loading state.',
    'Render items in a FlatList with testID "feed-list" and stable keys (item.id).',
    'When the end is reached, request the next page with the last nextCursor and append the results.',
    'Ignore onEndReached while a request is already in flight (no duplicate calls).',
    'Stop requesting when hasMore is false and show the footer text "You\'ve reached the end".',
    'Show a footer spinner while loading more.',
    'Pull-to-refresh reloads from the first page and replaces the list.',
    'On error, show the message with a "Retry" button (full-screen if no items yet, footer otherwise).',
    'Optimise the list: memoised row, getItemLayout for fixed-height rows, sensible window sizes.',
  ],
  expectedOutput: [
    'Initial load shows "Feed item #1" … "Feed item #15".',
    'Scrolling down loads #16–#30, and so on, until "Feed item #95" and "You\'ve reached the end".',
    'Fast scrolling never shows duplicated items and never sends two requests at once.',
  ],
  sampleData: `fetchFeedPage({ cursor: null })
-> { items: [{ id: 'item-1', title: 'Feed item #1', author: 'Asha', createdAt: '2026-01-01T00:00:00.000Z' }, ...15],
     nextCursor: 'item-15', hasMore: true }

fetchFeedPage({ cursor: 'item-90' })
-> { items: [...5 items], nextCursor: null, hasMore: false }`,
  testContract: [
    'FlatList testID: "feed-list" with onEndReached and onRefresh',
    'Item text: the item title, e.g. "Feed item #1"',
    'End text: "You\'ve reached the end"',
    'Retry button text: "Retry"',
    'Calls fetchFeedPage({ cursor, ... }) from src/services/feedService (mocked in tests)',
  ],
  hints: [
    'A `useRef(false)` "isFetching" flag is updated synchronously; state is not, so state alone cannot stop duplicates.',
    'Keep nextCursor in a ref (or read it inside a functional update) to avoid stale closures.',
    'Extract the logic into a useCursorPagination(fetchPage) hook: easier to test.',
  ],
  starterFile: 'src/interview/starter/InfiniteScrollStarter.tsx',
  testFile: 'src/interview/tests/infiniteScroll.test.tsx',
};

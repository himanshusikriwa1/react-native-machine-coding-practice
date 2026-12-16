# RN Machine Coding Practice

A practice environment for SDE I React Native machine coding interviews.
You pick a task, read the brief, start a timer and write the code yourself in a starter file. The code renders live in the app.
Automated tests then grade it. Reference solutions stay hidden until you choose to reveal them.

**Stack:** Expo SDK 58 · React Native 0.88 · TypeScript · React Navigation (native stack) · React Native Paper · Lucide · Axios · Redux Toolkit · AsyncStorage · Jest + React Native Testing Library 14

## Run it

```bash
npm install            # first time only
npx expo start         # scan the QR code with Expo Go (same Wi-Fi), or press i / a for a simulator
```

| Command | What it does |
|---|---|
| `npm test` | Runs every test against the **reference solutions**. All of them should pass. |
| `npm run test:starter` | Grades **your** starter code for every exercise. |
| `npm run test:starter -- employeeCrud` | Grades a single exercise (test file name). |
| `npm run typecheck` | Runs the TypeScript compiler without emitting files (`tsc --noEmit`). |

## Interview workflow

1. **Dashboard → pick a task.** The brief screen shows:
   - problem statement, requirements, expected output and sample data
   - time limit and difficulty
   - the *test contract*: the exact labels and testIDs the tests look for
2. Press **Start attempt**. The Workspace screen starts a countdown and renders your starter component live.
3. Code in the starter file shown in the brief, e.g. `src/interview/starter/EmployeeCrudStarter.tsx`. Fast Refresh updates the app as you save.
4. Open **Brief** in the Workspace to tick off requirements, then run `npm run test:starter -- <name>`.
5. Press **Finish** to save the attempt (time used + requirements met) to your history.
6. Done? Turn on **Profile → Reveal solutions** to compare with the reference app.

To retry an exercise from scratch, commit the untouched project once (`git add -A && git commit -m "Baseline"`).
After that, `git checkout -- src/interview/starter/` resets every starter.

## Exercises

| # | Task | Difficulty | Time | Test file |
|---|---|---|---|---|
| 1 | Employee CRUD (FlatList, add/edit/delete, search, validation) | Medium | 45 min | `employeeCrud` |
| 2 | Debounced Search & Filters (500 ms, cancellation, states) | Medium | 45 min | `debouncedSearch` |
| 3 | Infinite Scrolling (cursor pagination, no duplicate calls, refresh) | Hard | 45 min | `infiniteScroll` |
| 4 | Todo App (CRUD, filters, AsyncStorage) | Easy | 40 min | `todoApp` |
| 5 | Product Listing & Details (search, category, sort, navigation) | Medium | 60 min | `productListing` |
| 6 | API Integration (Axios service, GET/POST/PUT/DELETE, retry, cancel) | Hard | 60 min | `apiIntegration` |

| Concept drill | Concepts | Test file |
|---|---|---|
| Stopwatch | useState, useEffect, useRef | `stopwatch` |
| Optimise a Slow List | React.memo, useCallback, useMemo, FlatList performance | `memoList` |
| useFetch Custom Hook | custom hooks, API, hook testing | `useFetch` |
| Theme Switcher | Context API | `themeContext` |
| Redux Cart | Redux Toolkit basics | `reduxCart` |
| Contacts | SectionList | `contacts` |
| Error Boundary | error boundaries | `errorBoundary` |
| Persisted Settings | AsyncStorage | `persistedSettings` |

The dashboard's **Concept map** shows where each topic is practised.

## Folder structure

```
App.tsx                         Providers: SafeArea, Paper theme, ErrorBoundary, PracticeContext, navigation
src/
  navigation/                   Native-stack navigator + typed route params
  screens/                      Dashboard, ExerciseBrief, Workspace (timer), Solution (locked), Profile Details
  components/                   Shared UI: StateViews (loading/empty/error), ErrorBoundary, ExerciseCard, ...
  context/PracticeContext.tsx   Context API + AsyncStorage: solution lock + attempt history
  hooks/useCountdown.ts         Interview timer
  services/                     Axios client + product/user services + offline cursor-paginated feed mock
  data/  types/  theme/  utils/
  interview/
    questions/                  Brief for each exercise (statement, requirements, sample data, limits)
    starter/                    ← YOUR code (rendered live in the Workspace)
    solutions/                  Reference implementations (only shown once revealed)
    tests/                      Tests for each exercise; target = solution (default) or starter
  __tests__/                    App tests: hooks, services (API mocking), components, context, navigation
  test-utils/                   renderWithProviders, pickImplementation, Lucide mock
```

## Testing notes

- **API mocking.** There are two styles:
  - `jest.mock('../../services/userService')` replaces the whole module (see the exercise tests).
  - `jest.spyOn(apiClient, 'get')` mocks the axios instance (see `src/__tests__/services.test.ts` and `useFetch.test.tsx`).
- **Hook tests** use `renderHook`; timers use `jest.useFakeTimers()`.
- **RNTL v14 is async.** Always `await render(...)`, `await fireEvent...` and `await renderHook(...)`.
- Lucide icons are swapped for an empty mock in Jest (`src/test-utils/lucideMock.js`), and AsyncStorage uses its official in-memory mock (`jest.setup.ts`).

## Data sources

- **DummyJSON** (`https://dummyjson.com`): products, users, posts and quotes. Writes are simulated: a created post always gets id 252 and cannot be updated or deleted on the server, so the solution handles those posts locally.
- **Infinite scroll** uses an in-memory mock (`src/services/feedService.ts`), so it works offline. It has the same shape as the Spring backend in `../../cursor-based-infinite-scroll` (`items`/`nextCursor`/`hasMore`).

## Why not Expo Router?

The brief asked for React Navigation, so routes are declared in `src/navigation/RootNavigator.tsx`. All dependencies run in **Expo Go**, so no development build is needed.
# react-native-machine-coding-practice

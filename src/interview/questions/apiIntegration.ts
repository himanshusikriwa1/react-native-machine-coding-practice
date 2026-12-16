import type { Exercise } from '../types';

export const apiIntegrationQuestion: Exercise = {
  id: 'api-integration',
  kind: 'task',
  title: 'API Integration (CRUD + Retry + Cancel)',
  screenName: 'API Integration',
  summary: 'Axios service layer with GET/POST/PUT/DELETE, request states, retry and cancellation.',
  difficulty: 'Hard',
  timeLimitMinutes: 60,
  concepts: ['Axios', 'Service layer', 'AbortController', 'useRef', 'Error handling'],
  problemStatement:
    'Build a "Posts" admin screen on top of the DummyJSON REST API. First write a small, typed service layer ' +
    '(GET, POST, PUT, DELETE) with Axios, then a screen that shows clear loading, success and error states, ' +
    'can retry failed requests and can cancel a slow request.',
  requirements: [
    'Service layer in its own module: getPosts(signal, options), createPost(input), updatePost(id, changes), deletePost(id).',
    'Load posts on mount. Show a loading indicator and a "Cancel request" button that aborts the GET.',
    'A cancelled GET shows "Request cancelled" and a "Reload" button. A cancellation is NOT an error.',
    'A failed GET shows a readable message and a "Retry" button.',
    'Create: title (required: "Title is required") + body → "Create Post" → new post appears first.',
    'Edit: "Edit <title>" fills the form; the button becomes "Update Post" and sends PUT.',
    'Delete: "Delete <title>" sends DELETE and removes the post.',
    'Show success feedback: "Post created", "Post updated", "Post deleted". Disable the submit button while saving.',
    'A failed write shows its error with a "Retry" button that repeats the same request.',
    'Abort in-flight requests when the screen unmounts.',
  ],
  expectedOutput: [
    'On open: spinner + "Cancel request", then 10 posts.',
    'Press "Cancel request" quickly → "Request cancelled" + "Reload".',
    'Turn on "Simulate error" → error message + "Retry".',
    'Create "Hello" → it appears at the top and a "Post created" snackbar shows.',
  ],
  sampleData: `GET https://dummyjson.com/posts?limit=10&select=title,body,userId&delay=1500
{ "posts": [ { "id": 1, "title": "His mother had always taught him", "body": "...", "userId": 121 } ], "total": 251 }

POST https://dummyjson.com/posts/add   { "title": "Hello", "body": "World", "userId": 1 }
-> { "id": 252, "title": "Hello", "body": "World", "userId": 1 }

Note: DummyJSON does not persist writes. PUT/DELETE on id 252 returns 404:
update such "local only" posts in state without calling the API.`,
  testContract: [
    'Service module: src/interview/starter/postService.ts (signatures already provided; mocked in tests)',
    'Inputs testID: "post-title-input", "post-body-input"',
    'Buttons: "Create Post", "Update Post", "Cancel request", "Reload", "Retry"',
    'Row actions accessibilityLabel: "Edit <title>", "Delete <title>"',
    'Texts: "Title is required", "Request cancelled", "Post created", "Post updated", "Post deleted"',
  ],
  hints: [
    'Keep the current AbortController in a useRef so a button can abort it.',
    'axios.isCancel(error) tells a cancellation apart from a real failure.',
    'For retry, store a function that repeats the failed request (e.g. in a ref).',
  ],
  starterFile: 'src/interview/starter/ApiIntegrationStarter.tsx',
  testFile: 'src/interview/tests/apiIntegration.test.tsx',
};

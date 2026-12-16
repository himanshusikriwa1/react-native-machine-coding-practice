/**
 * TASK 6: API Integration (CRUD, states, retry, cancellation)   (Hard · 60 min)
 * Full brief: open the task in the app, or src/interview/questions/apiIntegration.ts
 *
 * Step 1: implement the service layer in ./postService.ts
 * Step 2: build the screen here, calling ONLY those service functions.
 *
 * Grade it with:  npm run test:starter -- apiIntegration
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

// import { createPost, deletePost, getPosts, updatePost } from './postService';
// import { getErrorMessage, isRequestCancelled } from '../../services/apiClient';

// TODO 1: GET posts on mount. Show a loading indicator and a "Cancel request" button that aborts it
//         (AbortController) -> show "Request cancelled" + "Reload".
// TODO 2: On GET failure show the error message + "Retry".
// TODO 3: Form (testIDs "post-title-input", "post-body-input") + "Create Post" -> POST, prepend to list.
//         Empty title -> "Title is required".
// TODO 4: "Edit <title>" fills the form; button becomes "Update Post" -> PUT.
// TODO 5: "Delete <title>" -> DELETE, remove from list.
// TODO 6: Success feedback ("Post created" / "Post updated" / "Post deleted").
//         Failed writes show the error + "Retry", which repeats the same request.

export default function ApiIntegrationStarter() {
  return (
    <View style={styles.container}>
      <Text variant="titleMedium">API integration: start coding here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});

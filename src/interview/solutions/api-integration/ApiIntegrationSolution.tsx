import { Pencil, Trash2 } from 'lucide-react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import {
  ActivityIndicator,
  Button,
  Card,
  Divider,
  HelperText,
  IconButton,
  Snackbar,
  Switch,
  Text,
  TextInput,
  useTheme,
} from 'react-native-paper';

import { EmptyState } from '../../../components/StateViews';
import { getErrorMessage, isRequestCancelled } from '../../../services/apiClient';
import { spacing } from '../../../theme';
import type { Post } from '../../../types';
import { createPost, deletePost, getPosts, updatePost } from './postService';

type RequestStatus = 'idle' | 'loading' | 'success' | 'error' | 'cancelled';

export default function ApiIntegrationSolution() {
  const { colors } = useTheme();

  // GET state
  const [posts, setPosts] = useState<Post[]>([]);
  const [listStatus, setListStatus] = useState<RequestStatus>('idle');
  const [listError, setListError] = useState<string | null>(null);
  const [simulateError, setSimulateError] = useState(false);
  const listControllerRef = useRef<AbortController | null>(null);

  // POST / PUT / DELETE state
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [titleError, setTitleError] = useState<string | null>(null);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mutationError, setMutationError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const retryMutationRef = useRef<(() => void) | null>(null);

  const loadPosts = useCallback(async () => {
    listControllerRef.current?.abort(); // a new load replaces any in-flight one
    const controller = new AbortController();
    listControllerRef.current = controller;

    setListStatus('loading');
    setListError(null);
    try {
      const data = await getPosts(controller.signal, { simulateError });
      setPosts(data);
      setListStatus('success');
    } catch (error) {
      if (isRequestCancelled(error)) {
        setListStatus('cancelled');
        return;
      }
      setListError(getErrorMessage(error));
      setListStatus('error');
    }
  }, [simulateError]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  // Abort whatever is in flight when the screen unmounts.
  useEffect(() => () => listControllerRef.current?.abort(), []);

  const cancelLoading = () => listControllerRef.current?.abort();

  /** Runs a write request with shared loading / success / error / retry handling. */
  const runMutation = async (request: () => Promise<void>, message: string) => {
    setIsSubmitting(true);
    setMutationError(null);
    try {
      await request();
      retryMutationRef.current = null;
      setSuccessMessage(message);
    } catch (error) {
      setMutationError(getErrorMessage(error));
      retryMutationRef.current = () => runMutation(request, message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setTitle('');
    setBody('');
    setTitleError(null);
    setEditingPost(null);
  };

  const handleSubmit = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setTitleError('Title is required');
      return;
    }
    const input = { title: trimmedTitle, body: body.trim(), userId: 1 };

    if (editingPost) {
      const target = editingPost;
      runMutation(async () => {
        // DummyJSON doesn't persist created posts, so a PUT for them would 404: update locally instead.
        const updated = target.isLocalOnly ? input : await updatePost(target.id, input);
        setPosts((previous) =>
          previous.map((post) => (post.id === target.id ? { ...post, title: updated.title, body: updated.body } : post)),
        );
        resetForm();
      }, 'Post updated');
    } else {
      runMutation(async () => {
        const created = await createPost(input);
        // DummyJSON returns the same id (252) for every new post: give it a unique local id.
        setPosts((previous) => [{ ...created, id: Date.now(), isLocalOnly: true }, ...previous]);
        resetForm();
      }, 'Post created');
    }
  };

  const handleDelete = (post: Post) => {
    runMutation(async () => {
      if (!post.isLocalOnly) await deletePost(post.id);
      setPosts((previous) => previous.filter((item) => item.id !== post.id));
      if (editingPost?.id === post.id) resetForm();
    }, 'Post deleted');
  };

  const startEditing = (post: Post) => {
    setEditingPost(post);
    setTitle(post.title);
    setBody(post.body);
    setTitleError(null);
  };

  const renderListState = () => {
    if (listStatus === 'loading') {
      return (
        <View style={styles.centered}>
          <ActivityIndicator testID="posts-loading" />
          <Button onPress={cancelLoading}>Cancel request</Button>
        </View>
      );
    }
    if (listStatus === 'error') {
      return (
        <View style={styles.centered}>
          <Text style={{ color: colors.error }}>{listError}</Text>
          <Button mode="contained" onPress={loadPosts}>
            Retry
          </Button>
        </View>
      );
    }
    if (listStatus === 'cancelled') {
      return (
        <View style={styles.centered}>
          <Text>Request cancelled</Text>
          <Button mode="contained" onPress={loadPosts}>
            Reload
          </Button>
        </View>
      );
    }
    return null;
  };

  const listState = renderListState();

  return (
    <View style={styles.container}>
      <Card mode="contained" style={styles.form}>
        <Card.Content style={styles.formContent}>
          <TextInput
            testID="post-title-input"
            mode="outlined"
            dense
            label="Title"
            value={title}
            onChangeText={(text) => {
              setTitle(text);
              setTitleError(null);
            }}
            error={Boolean(titleError)}
          />
          {titleError ? <HelperText type="error">{titleError}</HelperText> : null}
          <TextInput
            testID="post-body-input"
            mode="outlined"
            dense
            label="Body"
            value={body}
            onChangeText={setBody}
            multiline
          />
          <View style={styles.formActions}>
            {editingPost ? <Button onPress={resetForm}>Cancel edit</Button> : null}
            <Button mode="contained" onPress={handleSubmit} loading={isSubmitting} disabled={isSubmitting}>
              {editingPost ? 'Update Post' : 'Create Post'}
            </Button>
          </View>
        </Card.Content>
      </Card>

      {mutationError ? (
        <View style={[styles.errorBanner, { backgroundColor: colors.errorContainer }]}>
          <Text style={[styles.flex, { color: colors.onErrorContainer }]}>{mutationError}</Text>
          <Button onPress={() => retryMutationRef.current?.()}>Retry</Button>
          <Button onPress={() => setMutationError(null)}>Dismiss</Button>
        </View>
      ) : null}

      <View style={styles.toolbar}>
        <Text testID="request-status" variant="labelLarge">{`GET /posts: ${listStatus}`}</Text>
        <View style={styles.switchRow}>
          <Text variant="labelMedium">Simulate error</Text>
          <Switch value={simulateError} onValueChange={setSimulateError} />
        </View>
      </View>

      {listState ?? (
        <FlatList
          data={posts}
          keyExtractor={(post) => String(post.id)}
          ItemSeparatorComponent={Divider}
          ListEmptyComponent={<EmptyState title="No posts" />}
          renderItem={({ item }) => (
            <View style={styles.postRow}>
              <View style={styles.flex}>
                <Text variant="titleSmall" numberOfLines={1}>
                  {item.title}
                </Text>
                <Text variant="bodySmall" numberOfLines={2} style={{ color: colors.onSurfaceVariant }}>
                  {item.body}
                </Text>
              </View>
              <IconButton
                accessibilityLabel={`Edit ${item.title}`}
                icon={({ size, color }) => <Pencil size={size} color={color} />}
                onPress={() => startEditing(item)}
              />
              <IconButton
                accessibilityLabel={`Delete ${item.title}`}
                icon={({ size }) => <Trash2 size={size} color={colors.error} />}
                onPress={() => handleDelete(item)}
                disabled={isSubmitting}
              />
            </View>
          )}
        />
      )}

      <Snackbar visible={successMessage !== null} onDismiss={() => setSuccessMessage(null)} duration={2000}>
        {successMessage ?? ''}
      </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  form: { margin: spacing.lg, marginBottom: spacing.sm },
  formContent: { gap: spacing.xs },
  formActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.sm, marginTop: spacing.xs },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.lg,
    paddingLeft: spacing.md,
    borderRadius: 8,
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md, padding: spacing.xl },
  postRow: { flexDirection: 'row', alignItems: 'center', paddingLeft: spacing.lg },
});

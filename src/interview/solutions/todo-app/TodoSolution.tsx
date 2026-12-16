import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Button, Divider, HelperText, SegmentedButtons, Text, TextInput } from 'react-native-paper';

import { EmptyState, LoadingState } from '../../../components/StateViews';
import { spacing } from '../../../theme';
import type { Todo, TodoFilter } from '../../../types';
import { createId } from '../../../utils/format';
import { TodoItem } from './TodoItem';

export const TODO_STORAGE_KEY = '@practice/todos';

const EMPTY_MESSAGES: Record<TodoFilter, string> = {
  all: 'No tasks yet',
  pending: 'No pending tasks',
  completed: 'No completed tasks',
};

export default function TodoSolution() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [filter, setFilter] = useState<TodoFilter>('all');

  // 1. Load saved todos once.
  useEffect(() => {
    AsyncStorage.getItem(TODO_STORAGE_KEY)
      .then((stored) => {
        if (stored) setTodos(JSON.parse(stored) as Todo[]);
      })
      .catch((error) => console.warn('Could not load todos', error))
      .finally(() => setIsHydrated(true));
  }, []);

  // 2. Save after every change, but only after loading (otherwise [] would overwrite saved data).
  useEffect(() => {
    if (!isHydrated) return;
    AsyncStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos)).catch((error) =>
      console.warn('Could not save todos', error),
    );
  }, [todos, isHydrated]);

  const addTodo = () => {
    const title = newTitle.trim();
    if (!title) {
      setInputError('Task title cannot be empty');
      return;
    }
    setTodos((previous) => [{ id: createId(), title, completed: false, createdAt: Date.now() }, ...previous]);
    setNewTitle('');
    setInputError(null);
  };

  const toggleTodo = useCallback((id: string) => {
    setTodos((previous) => previous.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)));
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((previous) => previous.filter((todo) => todo.id !== id));
  }, []);

  const renameTodo = useCallback((id: string, title: string) => {
    setTodos((previous) => previous.map((todo) => (todo.id === id ? { ...todo, title } : todo)));
  }, []);

  const visibleTodos = useMemo(() => {
    if (filter === 'pending') return todos.filter((todo) => !todo.completed);
    if (filter === 'completed') return todos.filter((todo) => todo.completed);
    return todos;
  }, [todos, filter]);

  const completedCount = todos.filter((todo) => todo.completed).length;

  if (!isHydrated) return <LoadingState label="Loading tasks..." />;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.inputRow}>
          <TextInput
            mode="outlined"
            placeholder="What needs to be done?"
            value={newTitle}
            onChangeText={(text) => {
              setNewTitle(text);
              if (inputError) setInputError(null);
            }}
            onSubmitEditing={addTodo}
            returnKeyType="done"
            error={Boolean(inputError)}
            style={styles.input}
          />
          <Button mode="contained" onPress={addTodo}>
            Add
          </Button>
        </View>
        {inputError ? <HelperText type="error">{inputError}</HelperText> : null}

        <SegmentedButtons
          value={filter}
          onValueChange={(value) => setFilter(value as TodoFilter)}
          buttons={[
            { value: 'all', label: 'All' },
            { value: 'pending', label: 'Pending' },
            { value: 'completed', label: 'Completed' },
          ]}
        />
        <Text variant="labelMedium">{`${todos.length - completedCount} left · ${completedCount} done`}</Text>
      </View>

      <FlatList
        data={visibleTodos}
        keyExtractor={(todo) => todo.id}
        renderItem={({ item }) => (
          <TodoItem todo={item} onToggle={toggleTodo} onDelete={deleteTodo} onRename={renameTodo} />
        )}
        ItemSeparatorComponent={Divider}
        ListEmptyComponent={<EmptyState title={EMPTY_MESSAGES[filter]} />}
        contentContainerStyle={visibleTodos.length === 0 ? styles.emptyList : undefined}
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: spacing.lg, gap: spacing.md },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  input: { flex: 1 },
  emptyList: { flexGrow: 1 },
});

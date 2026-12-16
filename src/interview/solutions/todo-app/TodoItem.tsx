import { Pencil, Square, SquareCheck, Trash2 } from 'lucide-react-native';
import React, { memo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Button, IconButton, Text, TextInput, useTheme } from 'react-native-paper';

import { spacing } from '../../../theme';
import type { Todo } from '../../../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
}

export const TodoItem = memo(function TodoItem({ todo, onToggle, onDelete, onRename }: TodoItemProps) {
  const { colors } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(todo.title);

  const saveEdit = () => {
    const title = draftTitle.trim();
    if (!title) return;
    onRename(todo.id, title);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <View style={[styles.row, { backgroundColor: colors.surface }]}>
        <TextInput
          testID="todo-edit-input"
          mode="outlined"
          dense
          value={draftTitle}
          onChangeText={setDraftTitle}
          onSubmitEditing={saveEdit}
          style={styles.flex}
          autoFocus
        />
        <Button onPress={saveEdit}>Save</Button>
      </View>
    );
  }

  const CheckIcon = todo.completed ? SquareCheck : Square;

  return (
    <View style={[styles.row, { backgroundColor: colors.surface }]}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: todo.completed }}
        accessibilityLabel={`Toggle ${todo.title}`}
        onPress={() => onToggle(todo.id)}
        hitSlop={8}
      >
        <CheckIcon size={24} color={todo.completed ? colors.primary : colors.onSurfaceVariant} />
      </Pressable>
      <Text
        variant="bodyLarge"
        style={[styles.flex, todo.completed && { textDecorationLine: 'line-through', color: colors.onSurfaceVariant }]}
      >
        {todo.title}
      </Text>
      <IconButton
        accessibilityLabel={`Edit ${todo.title}`}
        icon={({ size, color }) => <Pencil size={size} color={color} />}
        onPress={() => {
          setDraftTitle(todo.title);
          setIsEditing(true);
        }}
      />
      <IconButton
        accessibilityLabel={`Delete ${todo.title}`}
        icon={({ size }) => <Trash2 size={size} color={colors.error} />}
        onPress={() => onDelete(todo.id)}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingLeft: spacing.lg,
    paddingVertical: spacing.xs,
  },
  flex: { flex: 1 },
});

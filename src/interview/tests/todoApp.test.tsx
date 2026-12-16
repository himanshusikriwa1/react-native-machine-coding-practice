import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import React from 'react';

import { pickImplementation, renderWithProviders } from '../../test-utils/render';
import TodoSolution, { TODO_STORAGE_KEY } from '../solutions/todo-app/TodoSolution';
import TodoStarter from '../starter/TodoStarter';

const TodoApp = pickImplementation(TodoSolution, TodoStarter);

async function addTodo(title: string) {
  await fireEvent.changeText(screen.getByPlaceholderText('What needs to be done?'), title);
  await fireEvent.press(screen.getByText('Add'));
}

describe('Task 4: Todo app', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('adds todos and rejects empty titles', async () => {
    await renderWithProviders(<TodoApp />);
    await screen.findByPlaceholderText('What needs to be done?');

    await addTodo('   ');
    expect(screen.getByText('Task title cannot be empty')).toBeOnTheScreen();

    await addTodo('Buy milk');
    expect(screen.getByText('Buy milk')).toBeOnTheScreen();
    expect(screen.queryByText('Task title cannot be empty')).not.toBeOnTheScreen();
  });

  it('toggles, filters and deletes', async () => {
    await renderWithProviders(<TodoApp />);
    await screen.findByPlaceholderText('What needs to be done?');
    await addTodo('Buy milk');
    await addTodo('Walk dog');

    await fireEvent.press(screen.getByLabelText('Toggle Buy milk'));
    expect(screen.getByLabelText('Toggle Buy milk')).toBeChecked();

    await fireEvent.press(screen.getByText('Completed'));
    expect(screen.getByText('Buy milk')).toBeOnTheScreen();
    expect(screen.queryByText('Walk dog')).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByText('Pending'));
    expect(screen.getByText('Walk dog')).toBeOnTheScreen();
    expect(screen.queryByText('Buy milk')).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByLabelText('Delete Walk dog'));
    expect(screen.queryByText('Walk dog')).not.toBeOnTheScreen();
  });

  it('edits a todo title', async () => {
    await renderWithProviders(<TodoApp />);
    await screen.findByPlaceholderText('What needs to be done?');
    await addTodo('Buy milk');

    await fireEvent.press(screen.getByLabelText('Edit Buy milk'));
    await fireEvent.changeText(screen.getByTestId('todo-edit-input'), 'Buy oat milk');
    await fireEvent.press(screen.getByText('Save'));

    expect(screen.getByText('Buy oat milk')).toBeOnTheScreen();
  });

  it('persists todos to AsyncStorage and restores them', async () => {
    const { unmount } = await renderWithProviders(<TodoApp />);
    await screen.findByPlaceholderText('What needs to be done?');
    await addTodo('Persist me');

    await waitFor(async () => {
      const stored = JSON.parse((await AsyncStorage.getItem(TODO_STORAGE_KEY)) ?? '[]');
      expect(stored).toEqual([expect.objectContaining({ title: 'Persist me', completed: false })]);
    });

    await unmount();
    await renderWithProviders(<TodoApp />);
    expect(await screen.findByText('Persist me')).toBeOnTheScreen();
  });
});

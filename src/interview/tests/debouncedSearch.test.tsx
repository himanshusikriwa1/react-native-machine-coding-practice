import { act, fireEvent, renderHook, screen } from '@testing-library/react-native';
import React from 'react';

import { searchUsers } from '../../services/userService';
import { describeReference, pickImplementation, renderWithProviders } from '../../test-utils/render';
import type { User } from '../../types';
import DebouncedSearchSolution from '../solutions/debounced-search/DebouncedSearchSolution';
import { useDebounce } from '../solutions/debounced-search/useDebounce';
import DebouncedSearchStarter from '../starter/DebouncedSearchStarter';

// API mocking: replace the real service module with jest.fn()s.
jest.mock('../../services/userService');
const mockedSearchUsers = jest.mocked(searchUsers);

const DebouncedSearch = pickImplementation(DebouncedSearchSolution, DebouncedSearchStarter);

const EMILY: User = {
  id: 1,
  firstName: 'Emily',
  lastName: 'Johnson',
  email: 'emily.johnson@x.dummyjson.com',
  image: 'https://dummyjson.com/icon/emilys/128',
  role: 'admin',
};

async function typeAndWait(text: string, ms: number) {
  await fireEvent.changeText(screen.getByPlaceholderText('Search users'), text);
  await act(async () => {
    jest.advanceTimersByTime(ms);
  });
}

describe('Task 2: Debounced search', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockedSearchUsers.mockReset();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('waits 500ms after the last keystroke and calls the API once', async () => {
    mockedSearchUsers.mockResolvedValue([EMILY]);
    await renderWithProviders(<DebouncedSearch />);

    await typeAndWait('e', 200);
    await typeAndWait('em', 200);
    await typeAndWait('emi', 499);
    expect(mockedSearchUsers).not.toHaveBeenCalled();

    await act(async () => {
      jest.advanceTimersByTime(1);
    });
    expect(mockedSearchUsers).toHaveBeenCalledTimes(1);
    expect(mockedSearchUsers).toHaveBeenCalledWith('emi', expect.anything());
    expect(await screen.findByText('Emily Johnson')).toBeOnTheScreen();
  });

  it('does not call the API for a blank query', async () => {
    await renderWithProviders(<DebouncedSearch />);

    await typeAndWait('   ', 600);

    expect(mockedSearchUsers).not.toHaveBeenCalled();
    expect(screen.getByText('Start typing to search users')).toBeOnTheScreen();
  });

  it('shows a loading indicator while the request is pending', async () => {
    mockedSearchUsers.mockReturnValue(new Promise(() => {})); // never resolves
    await renderWithProviders(<DebouncedSearch />);

    await typeAndWait('john', 500);

    expect(screen.getByTestId('search-loading')).toBeOnTheScreen();
  });

  it('shows an error and recovers with Retry', async () => {
    mockedSearchUsers.mockRejectedValueOnce(new Error('Server is down')).mockResolvedValueOnce([EMILY]);
    await renderWithProviders(<DebouncedSearch />);

    await typeAndWait('emi', 500);
    expect(await screen.findByText('Server is down')).toBeOnTheScreen();

    await fireEvent.press(screen.getByText('Retry'));
    expect(await screen.findByText('Emily Johnson')).toBeOnTheScreen();
    expect(mockedSearchUsers).toHaveBeenCalledTimes(2);
  });

  it('shows an empty state when nothing matches', async () => {
    mockedSearchUsers.mockResolvedValue([]);
    await renderWithProviders(<DebouncedSearch />);

    await typeAndWait('qwerty', 500);

    expect(await screen.findByText(/No users match/)).toBeOnTheScreen();
  });
});

// Hook test: always runs against the reference hook.
describeReference('useDebounce', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('only updates after the delay has passed without changes', async () => {
    const { result, rerender } = await renderHook(({ value }: { value: string }) => useDebounce(value, 500), {
      initialProps: { value: 'a' },
    });

    await rerender({ value: 'ab' });
    await act(async () => {
      jest.advanceTimersByTime(300);
    });
    expect(result.current).toBe('a');

    await act(async () => {
      jest.advanceTimersByTime(200);
    });
    expect(result.current).toBe('ab');
  });
});

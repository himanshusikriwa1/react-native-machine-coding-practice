import { act, fireEvent, renderHook, screen, waitFor } from '@testing-library/react-native';
import React from 'react';

import { fetchFeedPage } from '../../services/feedService';
import { describeReference, pickImplementation, renderWithProviders } from '../../test-utils/render';
import type { CursorPage, FeedItem } from '../../types';
import InfiniteScrollSolution from '../solutions/infinite-scroll/InfiniteScrollSolution';
import { useCursorPagination } from '../solutions/infinite-scroll/useCursorPagination';
import InfiniteScrollStarter from '../starter/InfiniteScrollStarter';

jest.mock('../../services/feedService', () => ({
  FEED_TOTAL_ITEMS: 4,
  fetchFeedPage: jest.fn(),
}));
const mockedFetchFeedPage = jest.mocked(fetchFeedPage);

const InfiniteScroll = pickImplementation(InfiniteScrollSolution, InfiniteScrollStarter);

function makeItem(id: number): FeedItem {
  return { id: `item-${id}`, title: `Feed item #${id}`, author: 'Asha', createdAt: '2026-01-01T00:00:00.000Z' };
}

const PAGE_1: CursorPage<FeedItem> = { items: [makeItem(1), makeItem(2)], nextCursor: 'item-2', hasMore: true };
const PAGE_2: CursorPage<FeedItem> = { items: [makeItem(3), makeItem(4)], nextCursor: null, hasMore: false };

/** A promise we resolve manually, to hold a request "in flight". */
function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((res) => {
    resolve = res;
  });
  return { promise, resolve };
}

describe('Task 3: Infinite scrolling', () => {
  beforeEach(() => mockedFetchFeedPage.mockReset());

  it('loads the first page with a null cursor', async () => {
    mockedFetchFeedPage.mockResolvedValueOnce(PAGE_1);
    await renderWithProviders(<InfiniteScroll />);

    expect(await screen.findByText('Feed item #1')).toBeOnTheScreen();
    expect(mockedFetchFeedPage).toHaveBeenCalledWith(expect.objectContaining({ cursor: null }));
  });

  it('loads the next page with nextCursor and prevents duplicate calls', async () => {
    const secondPage = deferred<CursorPage<FeedItem>>();
    mockedFetchFeedPage.mockResolvedValueOnce(PAGE_1).mockReturnValueOnce(secondPage.promise);
    await renderWithProviders(<InfiniteScroll />);
    await screen.findByText('Feed item #1');

    const list = screen.getByTestId('feed-list');
    await fireEvent(list, 'onEndReached');
    await fireEvent(list, 'onEndReached');
    await fireEvent(list, 'onEndReached');

    expect(mockedFetchFeedPage).toHaveBeenCalledTimes(2);
    expect(mockedFetchFeedPage).toHaveBeenLastCalledWith(expect.objectContaining({ cursor: 'item-2' }));

    await act(async () => secondPage.resolve(PAGE_2));
    expect(await screen.findByText('Feed item #4')).toBeOnTheScreen();
    expect(screen.getByText('Feed item #1')).toBeOnTheScreen();
  });

  it('stops at the end when hasMore is false', async () => {
    mockedFetchFeedPage.mockResolvedValueOnce(PAGE_1).mockResolvedValueOnce(PAGE_2);
    await renderWithProviders(<InfiniteScroll />);
    await screen.findByText('Feed item #1');

    await fireEvent(screen.getByTestId('feed-list'), 'onEndReached');
    expect(await screen.findByText("You've reached the end")).toBeOnTheScreen();

    await fireEvent(screen.getByTestId('feed-list'), 'onEndReached');
    expect(mockedFetchFeedPage).toHaveBeenCalledTimes(2);
  });

  it('refreshes from the first page', async () => {
    mockedFetchFeedPage
      .mockResolvedValueOnce(PAGE_1)
      .mockResolvedValueOnce({ items: [makeItem(99)], nextCursor: null, hasMore: false });
    await renderWithProviders(<InfiniteScroll />);
    await screen.findByText('Feed item #1');

    await fireEvent(screen.getByTestId('feed-list'), 'onRefresh');

    expect(await screen.findByText('Feed item #99')).toBeOnTheScreen();
    expect(screen.queryByText('Feed item #1')).not.toBeOnTheScreen();
    expect(mockedFetchFeedPage).toHaveBeenLastCalledWith(expect.objectContaining({ cursor: null }));
  });

  it('shows an error with Retry when the first page fails', async () => {
    mockedFetchFeedPage.mockRejectedValueOnce(new Error('Network error')).mockResolvedValueOnce(PAGE_1);
    await renderWithProviders(<InfiniteScroll />);

    expect(await screen.findByText('Network error')).toBeOnTheScreen();
    await fireEvent.press(screen.getByText('Retry'));

    expect(await screen.findByText('Feed item #1')).toBeOnTheScreen();
  });
});

// Hook test: always runs against the reference hook.
describeReference('useCursorPagination', () => {
  it('appends pages and exposes hasMore', async () => {
    const fetchPage = jest.fn().mockResolvedValueOnce(PAGE_1).mockResolvedValueOnce(PAGE_2);
    const { result } = await renderHook(() => useCursorPagination<FeedItem>(fetchPage));

    await waitFor(() => expect(result.current.items).toHaveLength(2));
    await act(async () => result.current.loadMore());

    await waitFor(() => expect(result.current.items).toHaveLength(4));
    expect(result.current.hasMore).toBe(false);
    expect(fetchPage).toHaveBeenNthCalledWith(2, 'item-2');
  });
});

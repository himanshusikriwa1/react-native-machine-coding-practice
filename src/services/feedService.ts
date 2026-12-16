import type { CursorPage, FeedItem } from '../types';

/**
 * In-memory mock of a cursor-paginated endpoint, so the infinite-scroll task
 * works offline and in Expo Go. Contract (same shape as a real backend):
 *
 *   fetchFeedPage({ cursor: null })        -> first page
 *   fetchFeedPage({ cursor: nextCursor })  -> next page
 *   hasMore === false                      -> no more pages
 */
export const FEED_TOTAL_ITEMS = 95;
export const FEED_PAGE_SIZE = 15;

const AUTHORS = ['Asha', 'Ben', 'Chen', 'Dana', 'Eli', 'Fatima'];

const ALL_FEED_ITEMS: FeedItem[] = Array.from({ length: FEED_TOTAL_ITEMS }, (_, index) => ({
  id: `item-${index + 1}`,
  title: `Feed item #${index + 1}`,
  author: AUTHORS[index % AUTHORS.length],
  createdAt: new Date(Date.UTC(2026, 0, 1) + index * 3_600_000).toISOString(),
}));

export interface FetchFeedPageParams {
  cursor: string | null;
  limit?: number;
  /** Simulated network latency in ms. */
  delayMs?: number;
  /** 0..1 probability that the request fails, to practise error handling. */
  failureRate?: number;
}

export function fetchFeedPage({
  cursor,
  limit = FEED_PAGE_SIZE,
  delayMs = 800,
  failureRate = 0,
}: FetchFeedPageParams): Promise<CursorPage<FeedItem>> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < failureRate) {
        reject(new Error('Network error: could not load the feed.'));
        return;
      }

      const startIndex = cursor === null ? 0 : ALL_FEED_ITEMS.findIndex((item) => item.id === cursor) + 1;
      if (cursor !== null && startIndex === 0) {
        reject(new Error(`Invalid cursor: ${cursor}`));
        return;
      }

      const items = ALL_FEED_ITEMS.slice(startIndex, startIndex + limit);
      const hasMore = startIndex + limit < FEED_TOTAL_ITEMS;
      resolve({
        items,
        nextCursor: hasMore ? items[items.length - 1].id : null,
        hasMore,
      });
    }, delayMs);
  });
}

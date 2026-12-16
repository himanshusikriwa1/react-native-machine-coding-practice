import { fireEvent, screen } from '@testing-library/react-native';
import { CanceledError } from 'axios';
import React from 'react';

import { pickImplementation, renderWithProviders } from '../../test-utils/render';
import type { Post } from '../../types';
import ApiIntegrationSolution from '../solutions/api-integration/ApiIntegrationSolution';
import * as solutionService from '../solutions/api-integration/postService';
import ApiIntegrationStarter from '../starter/ApiIntegrationStarter';
import * as starterService from '../starter/postService';

// Both service modules are auto-mocked: no real HTTP calls in tests.
jest.mock('../solutions/api-integration/postService');
jest.mock('../starter/postService');

const ApiIntegration = pickImplementation(ApiIntegrationSolution, ApiIntegrationStarter);
const service = jest.mocked(pickImplementation(solutionService, starterService) as typeof solutionService);

const POSTS: Post[] = [
  { id: 1, title: 'First post', body: 'Hello', userId: 1 },
  { id: 2, title: 'Second post', body: 'World', userId: 1 },
];

/** A GET that never resolves on its own, but rejects like axios when aborted. */
function pendingUntilAborted(signal?: AbortSignal): Promise<Post[]> {
  return new Promise((_resolve, reject) => {
    signal?.addEventListener('abort', () => reject(new CanceledError()));
  });
}

describe('Task 6: API integration', () => {
  beforeEach(() => {
    jest.resetAllMocks();
    service.getPosts.mockResolvedValue(POSTS);
  });

  it('GET: loads and shows posts', async () => {
    await renderWithProviders(<ApiIntegration />);

    expect(await screen.findByText('First post')).toBeOnTheScreen();
    expect(service.getPosts).toHaveBeenCalledTimes(1);
  });

  it('GET: shows an error and retries', async () => {
    service.getPosts.mockReset().mockRejectedValueOnce(new Error('Server exploded')).mockResolvedValueOnce(POSTS);
    await renderWithProviders(<ApiIntegration />);

    expect(await screen.findByText('Server exploded')).toBeOnTheScreen();
    await fireEvent.press(screen.getByText('Retry'));
    expect(await screen.findByText('First post')).toBeOnTheScreen();
  });

  it('GET: can be cancelled and reloaded', async () => {
    service.getPosts.mockReset().mockImplementationOnce(pendingUntilAborted).mockResolvedValueOnce(POSTS);
    await renderWithProviders(<ApiIntegration />);

    await fireEvent.press(await screen.findByText('Cancel request'));
    expect(await screen.findByText('Request cancelled')).toBeOnTheScreen();

    await fireEvent.press(screen.getByText('Reload'));
    expect(await screen.findByText('First post')).toBeOnTheScreen();
  });

  it('POST: validates, creates a post and shows success', async () => {
    service.createPost.mockResolvedValue({ id: 252, title: 'New post', body: 'Body', userId: 1 });
    await renderWithProviders(<ApiIntegration />);
    await screen.findByText('First post');

    await fireEvent.press(screen.getByText('Create Post'));
    expect(screen.getByText('Title is required')).toBeOnTheScreen();
    expect(service.createPost).not.toHaveBeenCalled();

    await fireEvent.changeText(screen.getByTestId('post-title-input'), 'New post');
    await fireEvent.changeText(screen.getByTestId('post-body-input'), 'Body');
    await fireEvent.press(screen.getByText('Create Post'));

    expect(await screen.findByText('New post')).toBeOnTheScreen();
    expect(service.createPost).toHaveBeenCalledWith(expect.objectContaining({ title: 'New post', body: 'Body' }));
    expect(await screen.findByText('Post created')).toBeOnTheScreen();
  });

  it('PUT: edits a post', async () => {
    service.updatePost.mockResolvedValue({ id: 1, title: 'Edited post', body: 'Hello', userId: 1 });
    await renderWithProviders(<ApiIntegration />);
    await screen.findByText('First post');

    await fireEvent.press(screen.getByLabelText('Edit First post'));
    expect(screen.getByTestId('post-title-input')).toHaveDisplayValue('First post');

    await fireEvent.changeText(screen.getByTestId('post-title-input'), 'Edited post');
    await fireEvent.press(screen.getByText('Update Post'));

    expect(await screen.findByText('Edited post')).toBeOnTheScreen();
    expect(service.updatePost).toHaveBeenCalledWith(1, expect.objectContaining({ title: 'Edited post' }));
  });

  it('DELETE: removes a post, and a failed delete can be retried', async () => {
    service.deletePost.mockRejectedValueOnce(new Error('Delete failed')).mockResolvedValueOnce(undefined);
    await renderWithProviders(<ApiIntegration />);
    await screen.findByText('Second post');

    await fireEvent.press(screen.getByLabelText('Delete Second post'));
    expect(await screen.findByText('Delete failed')).toBeOnTheScreen();
    expect(screen.getByText('Second post')).toBeOnTheScreen();

    await fireEvent.press(screen.getByText('Retry'));
    expect(await screen.findByText('Post deleted')).toBeOnTheScreen();
    expect(screen.queryByText('Second post')).not.toBeOnTheScreen();
    expect(service.deletePost).toHaveBeenCalledTimes(2);
    expect(service.deletePost).toHaveBeenLastCalledWith(2);
  });
});

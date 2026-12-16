import { fireEvent, screen } from '@testing-library/react-native';
import React from 'react';

import { pickImplementation, renderWithProviders } from '../../test-utils/render';
import MemoListSolution from '../solutions/memo-list/MemoListSolution';
import MemoListStarter from '../starter/MemoListStarter';

const MemoList = pickImplementation(MemoListSolution, MemoListStarter);

describe('Drill: Memo list', () => {
  it('does not re-render rows when the parent re-renders', async () => {
    await renderWithProviders(<MemoList />);
    expect(screen.getByTestId('renders-i1')).toHaveTextContent('renders: 1');

    await fireEvent.press(screen.getByText('Re-render parent'));

    expect(screen.getByTestId('renders-i1')).toHaveTextContent('renders: 1');
  });

  it('re-renders only the row that changed', async () => {
    await renderWithProviders(<MemoList />);

    await fireEvent.press(screen.getByLabelText(/^Favorite .* 1$/));

    expect(screen.getByTestId('renders-i1')).toHaveTextContent('renders: 2');
    expect(screen.getByTestId('renders-i2')).toHaveTextContent('renders: 1');
  });
});

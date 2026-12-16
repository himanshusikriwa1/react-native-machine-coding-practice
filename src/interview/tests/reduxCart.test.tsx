import { fireEvent, screen } from '@testing-library/react-native';
import React from 'react';

import { pickImplementation, renderWithProviders } from '../../test-utils/render';
import * as solutionSlice from '../solutions/redux-cart/cartSlice';
import ReduxCartSolution from '../solutions/redux-cart/ReduxCartSolution';
import * as starterSlice from '../starter/cartSlice';
import ReduxCartStarter from '../starter/ReduxCartStarter';

const ReduxCart = pickImplementation(ReduxCartSolution, ReduxCartStarter);
const slice = pickImplementation(solutionSlice, starterSlice as unknown as typeof solutionSlice);

const KEYBOARD = { id: 1, title: 'Keyboard', price: 50 };
const MOUSE = { id: 2, title: 'Mouse', price: 20 };

describe('Drill: Redux Toolkit cart: reducer & selectors', () => {
  it('adds items and increments quantity for duplicates', () => {
    const store = slice.createCartStore();
    store.dispatch(slice.addItem(KEYBOARD));
    store.dispatch(slice.addItem(KEYBOARD));
    store.dispatch(slice.addItem(MOUSE));

    expect(slice.selectCartItems(store.getState())).toEqual([
      { ...KEYBOARD, quantity: 2 },
      { ...MOUSE, quantity: 1 },
    ]);
    expect(slice.selectCartCount(store.getState())).toBe(3);
    expect(slice.selectCartTotal(store.getState())).toBe(120);
  });

  it('decrements, removes at zero, and clears', () => {
    const store = slice.createCartStore();
    store.dispatch(slice.addItem(KEYBOARD));
    store.dispatch(slice.addItem(MOUSE));

    store.dispatch(slice.decrementItem(KEYBOARD.id));
    expect(slice.selectCartItems(store.getState())).toEqual([{ ...MOUSE, quantity: 1 }]);

    store.dispatch(slice.clearCart());
    expect(slice.selectCartCount(store.getState())).toBe(0);
  });

  it('never mutates the previous state', () => {
    const before = slice.cartReducer(undefined, slice.addItem(KEYBOARD));
    const snapshot = JSON.parse(JSON.stringify(before));
    slice.cartReducer(before, slice.addItem(KEYBOARD));
    expect(before).toEqual(snapshot);
  });
});

describe('Drill: Redux Toolkit cart: screen', () => {
  it('adds products, updates quantities and the total', async () => {
    await renderWithProviders(<ReduxCart />);
    expect(screen.getByText('Your cart is empty')).toBeOnTheScreen();

    await fireEvent.press(screen.getByLabelText('Add Keyboard'));
    await fireEvent.press(screen.getByLabelText('Add Mouse'));
    await fireEvent.press(screen.getByLabelText('Increase Keyboard'));

    expect(screen.getByText('Keyboard × 2')).toBeOnTheScreen();
    expect(screen.getByText('Items in cart: 3')).toBeOnTheScreen();
    expect(screen.getByText('Total: $119.48')).toBeOnTheScreen();

    await fireEvent.press(screen.getByLabelText('Decrease Mouse'));
    expect(screen.queryByText('Mouse × 1')).not.toBeOnTheScreen();

    await fireEvent.press(screen.getByText('Clear cart'));
    expect(screen.getByText('Your cart is empty')).toBeOnTheScreen();
  });
});

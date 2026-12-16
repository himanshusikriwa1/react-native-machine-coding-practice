/**
 * DRILL: Redux Toolkit cart: part 1, the slice. Keep these export names: the tests import them.
 */
import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // TODO: add the product, or increase its quantity if it is already in the cart
    addItem(_state, _action: PayloadAction<Omit<CartItem, 'quantity'>>) {},
    // TODO: decrease quantity by 1; remove the item when it reaches 0
    decrementItem(_state, _action: PayloadAction<number>) {},
    // TODO: remove the item completely
    removeItem(_state, _action: PayloadAction<number>) {},
    // TODO: empty the cart
    clearCart() {},
  },
});

export const { addItem, decrementItem, removeItem, clearCart } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;

export function createCartStore() {
  return configureStore({ reducer: { cart: cartReducer } });
}

export type CartStore = ReturnType<typeof createCartStore>;
export type CartRootState = ReturnType<CartStore['getState']>;
export type CartDispatch = CartStore['dispatch'];

// TODO: implement the selectors
export const selectCartItems = (state: CartRootState) => state.cart.items;
export const selectCartCount = (_state: CartRootState) => 0;
export const selectCartTotal = (_state: CartRootState) => 0;

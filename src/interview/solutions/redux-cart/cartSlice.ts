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
    // Immer lets us write "mutating" code that produces an immutable update.
    addItem(state, action: PayloadAction<Omit<CartItem, 'quantity'>>) {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) existing.quantity += 1;
      else state.items.push({ ...action.payload, quantity: 1 });
    },
    decrementItem(state, action: PayloadAction<number>) {
      const existing = state.items.find((item) => item.id === action.payload);
      if (!existing) return;
      existing.quantity -= 1;
      if (existing.quantity <= 0) state.items = state.items.filter((item) => item.id !== action.payload);
    },
    removeItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearCart() {
      return initialState;
    },
  },
});

export const { addItem, decrementItem, removeItem, clearCart } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;

/** A store per screen keeps this drill self-contained (an app would have one root store). */
export function createCartStore() {
  return configureStore({ reducer: { cart: cartReducer } });
}

export type CartStore = ReturnType<typeof createCartStore>;
export type CartRootState = ReturnType<CartStore['getState']>;
export type CartDispatch = CartStore['dispatch'];

export const selectCartItems = (state: CartRootState) => state.cart.items;
export const selectCartCount = (state: CartRootState) =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0);
export const selectCartTotal = (state: CartRootState) =>
  state.cart.items.reduce((total, item) => total + item.price * item.quantity, 0);

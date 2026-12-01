// ============================================================
// LESSON: Reading and manipulating our Redux store
// ------------------------------------------------------------
// reducers  = functions that CHANGE state (we "dispatch" them)
// selectors = functions that READ state (we pass them to useSelector)
//
// Redux Toolkit lets us write "state.items[id] = ..." directly.
// (Behind the scenes it makes a safe copy for us.)
//
// state.cart.items looks like:
//   { 3: { product: {...}, qty: 2 }, 7: { product: {...}, qty: 1 } }
// ============================================================
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: {} },
  reducers: {
    addToCart: (state, action) => {
      const { product } = action.payload;
      const existing = state.items[product.id];
      if (existing) {
        existing.qty += 1;
      } else {
        state.items[product.id] = { product, qty: 1 };
      }
    },
    increaseQty: (state, action) => {
      const row = state.items[action.payload.id];
      if (row) row.qty += 1;
    },
    decreaseQty: (state, action) => {
      const row = state.items[action.payload.id];
      if (!row) return;
      row.qty -= 1;
      if (row.qty <= 0) delete state.items[action.payload.id];
    },
    removeFromCart: (state, action) => {
      delete state.items[action.payload.id];
    },
    clearCart: (state) => {
      state.items = {};
    },
  },
});

export const { addToCart, increaseQty, decreaseQty, removeFromCart, clearCart } =
  cartSlice.actions;

// ----- selectors -----
export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = (state) =>
  Object.values(state.cart.items).reduce((sum, row) => sum + row.qty, 0);

export const selectCartTotal = (state) =>
  Object.values(state.cart.items).reduce(
    (sum, row) => sum + Number(row.product.price) * row.qty,
    0
  );

export default cartSlice.reducer;

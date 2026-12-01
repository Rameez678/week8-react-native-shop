// ============================================================
// Products slice: API data inside Redux
// ------------------------------------------------------------
// createAsyncThunk runs async code (our axios call) and
// automatically dispatches 3 actions we can react to:
//   pending   -> request started   -> show spinner
//   fulfilled -> request worked    -> save the data
//   rejected  -> request failed    -> save the error
//
// The list and the details screen each have their OWN status,
// so loading one product never breaks the product list.
// ============================================================
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchProductsApi, fetchProductByIdApi } from '../api/client';

export const fetchProducts = createAsyncThunk('products/fetchAll', fetchProductsApi);
export const fetchProductById = createAsyncThunk('products/fetchById', fetchProductByIdApi);

const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,

  selected: null, // the product open on the details screen
  selectedStatus: 'idle',
  selectedError: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ----- all products -----
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })

      // ----- one product -----
      .addCase(fetchProductById.pending, (state) => {
        state.selectedStatus = 'loading';
        state.selectedError = null;
        state.selected = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.selectedStatus = 'succeeded';
        state.selected = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.selectedStatus = 'failed';
        state.selectedError = action.error.message;
      });
  },
});

export default productsSlice.reducer;

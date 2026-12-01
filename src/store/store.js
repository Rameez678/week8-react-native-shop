// ============================================================
// LESSON: Setting up Redux
// ------------------------------------------------------------
// The STORE is one big object holding our app's shared data.
// Each "slice" owns one part of it:
//   state.products  -> products from the API
//   state.cart      -> what the user wants to buy
//   state.favorites -> ids the user has hearted
//
// App.js wraps the app in <Provider store={store}> so every
// screen can READ with useSelector() and CHANGE with useDispatch().
// ============================================================
import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice';
import cartReducer from './cartSlice';
import favoritesReducer from './favoritesSlice';

const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    favorites: favoritesReducer,
  },
});

export default store;

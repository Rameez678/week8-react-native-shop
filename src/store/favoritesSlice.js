// Favorites slice: a simple list of product ids.
import { createSlice } from '@reduxjs/toolkit';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: { ids: [] },
  reducers: {
    toggleFavorite: (state, action) => {
      const id = action.payload.id;
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((x) => x !== id); // remove
      } else {
        state.ids.push(id); // add
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;

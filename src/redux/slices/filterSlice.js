import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedCategory: 'all',
  searchQuery: '',
  sortBy: 'default',
  priceRange: { min: 0, max: 1000 },
  ratingFilter: 0,
};

const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },

    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },

    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },

    setPriceRange: (state, action) => {
      state.priceRange = action.payload;
    },

    setRatingFilter: (state, action) => {
      state.ratingFilter = action.payload;
    },

    resetFilters: (state) => {
      return initialState;
    },
  },
});

export const {
  setCategory,
  setSearchQuery,
  setSortBy,
  setPriceRange,
  setRatingFilter,
  resetFilters,
} = filterSlice.actions;
export default filterSlice.reducer;
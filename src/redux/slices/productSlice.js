import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import sampleProducts from '../../data/products.json';

const api = axios.create({ baseURL: 'https://fakestoreapi.com', timeout: 6000 });

// Sample catalogue shipped with the app, used when the public API is down or blocks the request.
const localProducts = sampleProducts.map((product) => ({
  ...product,
  image: `${process.env.PUBLIC_URL}${product.image}`,
}));

const getOrFallback = async (path, fallback) => {
  try {
    const { data } = await api.get(path);
    return data || fallback;
  } catch {
    return fallback;
  }
};

export const fetchProducts = createAsyncThunk('products/fetchProducts', () =>
  getOrFallback('/products', localProducts)
);

export const fetchProductById = createAsyncThunk('products/fetchProductById', (productId) =>
  getOrFallback(
    `/products/${productId}`,
    localProducts.find((product) => product.id === Number(productId)) || null
  )
);

export const fetchCategories = createAsyncThunk('products/fetchCategories', () =>
  getOrFallback('/products/categories', [
    ...new Set(localProducts.map((product) => product.category)),
  ])
);

export const fetchProductsByCategory = createAsyncThunk(
  'products/fetchProductsByCategory',
  (category) =>
    getOrFallback(
      `/products/category/${encodeURIComponent(category)}`,
      localProducts.filter((product) => product.category === category)
    )
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    selectedProduct: null,
    categories: [],
    loading: true, // the product list is requested as soon as the app mounts
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export default productSlice.reducer;
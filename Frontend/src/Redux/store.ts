import { configureStore } from '@reduxjs/toolkit';
import authReducer from './Slices/authSlice'
import categoryReducer from './Slices/categorySlice'
import brandReducer from './Slices/brandSlice'
import productReducer from './Slices/productSlice'
import uiReducer from './Slices/uiSlice'
import cartReducer from './Slices/cartSlice'

// Create the Redux store
const store = configureStore({
  reducer: {
    auth:authReducer,
    categories: categoryReducer,
    brands: brandReducer,
    products:productReducer,
    UI : uiReducer,
    cart:cartReducer
  },
});

// Infer RootState and AppDispatch types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
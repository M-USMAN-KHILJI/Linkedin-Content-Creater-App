import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import contentReducer from './slices/contentSlice';
import linkedinReducer from './slices/linkedinSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    content: contentReducer,
    linkedin: linkedinReducer,
  },
});

export default store;

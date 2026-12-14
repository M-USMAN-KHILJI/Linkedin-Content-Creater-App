import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import contentReducer from './slices/contentSlice';
import linkedinReducer from './slices/linkedinSlice';
import notificationsReducer from './slices/notificationsSlice';
import userReducer from './slices/userSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    content: contentReducer,
    linkedin: linkedinReducer,
    notifications: notificationsReducer,
    user: userReducer,
  },
});

export default store;

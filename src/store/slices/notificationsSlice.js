import { createSlice } from '@reduxjs/toolkit';
import { clearSession } from './sessionSlice';

const initialState = {
  items: [],
  unreadCount: 0,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    setNotifications(state, action) {
      state.items = action.payload;
    },
    setUnreadCount(state, action) {
      state.unreadCount = action.payload;
    },
    clearAllNotifications(state) {
      state.items = [];
      state.unreadCount = 0;
    },
  },
  extraReducers: builder => builder.addCase(clearSession, () => initialState),
});

export const {
  setNotifications,
  setUnreadCount,
  clearAllNotifications,
} = notificationsSlice.actions;

export default notificationsSlice.reducer;

import { createSlice } from '@reduxjs/toolkit';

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
    resetNotifications() {
      return initialState;
    },
  },
});

export const {
  setNotifications,
  setUnreadCount,
  clearAllNotifications,
  resetNotifications,
} = notificationsSlice.actions;

export default notificationsSlice.reducer;

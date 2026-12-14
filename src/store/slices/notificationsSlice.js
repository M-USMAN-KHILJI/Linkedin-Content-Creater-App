import { createSlice } from '@reduxjs/toolkit';
import { MOCK_NOTIFICATIONS } from '../../services/content/mockNotifications';

const initialState = {
  items: MOCK_NOTIFICATIONS,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    clearAllNotifications(state) {
      state.items = [];
    },
  },
});

export const { clearAllNotifications } = notificationsSlice.actions;

export default notificationsSlice.reducer;

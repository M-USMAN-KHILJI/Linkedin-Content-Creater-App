import { createSlice } from '@reduxjs/toolkit';
import { MOCK_LINKEDIN_CONNECTION } from '../../services/content/mockDashboardData';

const initialState = { ...MOCK_LINKEDIN_CONNECTION };

const linkedinSlice = createSlice({
  name: 'linkedin',
  initialState,
  reducers: {
    connectLinkedIn(state) {
      state.connected = true;
    },
    disconnectLinkedIn(state) {
      state.connected = false;
    },
    toggleLinkedInConnection(state) {
      state.connected = !state.connected;
    },
  },
});

export const { connectLinkedIn, disconnectLinkedIn, toggleLinkedInConnection } =
  linkedinSlice.actions;

export default linkedinSlice.reducer;

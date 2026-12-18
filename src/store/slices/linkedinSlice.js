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
    // Replaces the mock/placeholder data with the real connection status
    // and profile fetched from GET /linkedin/me.
    setLinkedInAccount(state, action) {
      const { connected, name, email, profilePicture } = action.payload;
      state.connected = Boolean(connected);
      if (connected) {
        state.memberName = name || state.memberName;
        state.email = email || state.email;
        state.avatarUrl = profilePicture || state.avatarUrl;
      }
    },
  },
});

export const {
  connectLinkedIn,
  disconnectLinkedIn,
  toggleLinkedInConnection,
  setLinkedInAccount,
} = linkedinSlice.actions;

export default linkedinSlice.reducer;

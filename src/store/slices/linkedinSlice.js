import { createSlice } from '@reduxjs/toolkit';
import { clearSession } from './sessionSlice';

const initialState = {
  connected: false,
  memberName: '',
  email: '',
  avatarUrl: null,
};

const linkedinSlice = createSlice({
  name: 'linkedin',
  initialState,
  reducers: {
    disconnectLinkedIn() {
      return initialState;
    },
    // Stores the connection status and profile from GET /linkedin/me.
    setLinkedInAccount(state, action) {
      const { connected, name, email, profilePicture } = action.payload;
      if (!connected) {
        return initialState;
      }
      return {
        connected: true,
        memberName: name || '',
        email: email || '',
        avatarUrl: profilePicture || null,
      };
    },
  },
  extraReducers: builder => builder.addCase(clearSession, () => initialState),
});

export const { disconnectLinkedIn, setLinkedInAccount } = linkedinSlice.actions;

export default linkedinSlice.reducer;

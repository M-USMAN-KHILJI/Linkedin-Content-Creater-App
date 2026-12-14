import { createSlice } from '@reduxjs/toolkit';

// Placeholder signed-in user until the backend provides the real account.
const initialState = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  avatarUri: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Only the name and photo are editable; the email is deliberately ignored.
    updateProfile(state, action) {
      state.name = action.payload.name;
      state.avatarUri = action.payload.avatarUri;
    },
  },
});

export const { updateProfile } = userSlice.actions;
export default userSlice.reducer;

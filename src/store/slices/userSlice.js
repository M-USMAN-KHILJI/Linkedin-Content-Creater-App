import { createSlice } from '@reduxjs/toolkit';
import { clearSession } from './sessionSlice';

const initialState = {
  name: '',
  email: '',
  avatarUri: null,
  // Null until GET /users/me has answered.
  notificationPreferences: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateProfile(state, action) {
      return { ...state, ...action.payload };
    },
  },
  extraReducers: builder => builder.addCase(clearSession, () => initialState),
});

export const { updateProfile } = userSlice.actions;
export default userSlice.reducer;

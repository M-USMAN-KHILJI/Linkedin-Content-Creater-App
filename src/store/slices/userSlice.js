import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  name: '',
  email: '',
  avatarUri: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateProfile(state, action) {
      state.name = action.payload.name;
      state.avatarUri = action.payload.avatarUri;
      if (action.payload.email) {
        state.email = action.payload.email;
      }
    },
  },
});

export const { updateProfile } = userSlice.actions;
export default userSlice.reducer;

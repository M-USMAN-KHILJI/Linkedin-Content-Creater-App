import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  resetEmail: '',
  otpVerified: false,
  // Mock OTP code used for frontend-first verification before backend integration
  mockOtpCode: '123456',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setResetEmail(state, action) {
      state.resetEmail = (action.payload || '').trim();
      state.otpVerified = false;
    },
    setOtpVerified(state, action) {
      state.otpVerified = Boolean(action.payload);
    },
    clearPasswordResetState(state) {
      state.resetEmail = '';
      state.otpVerified = false;
    },
  },
});

export const { setResetEmail, setOtpVerified, clearPasswordResetState } =
  authSlice.actions;

export default authSlice.reducer;

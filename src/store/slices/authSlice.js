import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  resetEmail: '',
  otpVerified: false,
  // Short-lived token returned by POST /auth/verify-otp; required by
  // POST /auth/reset-password to prove the OTP step was completed.
  resetToken: '',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setResetEmail(state, action) {
      state.resetEmail = (action.payload || '').trim();
      state.otpVerified = false;
      state.resetToken = '';
    },
    setOtpVerified(state, action) {
      state.otpVerified = Boolean(action.payload.verified);
      state.resetToken = action.payload.resetToken || '';
    },
    clearPasswordResetState(state) {
      state.resetEmail = '';
      state.otpVerified = false;
      state.resetToken = '';
    },
  },
});

export const { setResetEmail, setOtpVerified, clearPasswordResetState } =
  authSlice.actions;

export default authSlice.reducer;

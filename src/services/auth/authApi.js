import apiClient from '../api/client';

/** Mirrors backend app/modules/auth/schemas.py + router.py. */

export const signup = ({ fullName, email, password }) =>
  apiClient
    .post('/auth/signup', { full_name: fullName, email, password })
    .then(res => res.data);

export const login = ({ email, password }) =>
  apiClient.post('/auth/login', { email, password }).then(res => res.data);

export const forgotPassword = ({ email }) =>
  apiClient.post('/auth/forgot-password', { email }).then(res => res.data);

export const verifyOtp = ({ email, otp }) =>
  apiClient.post('/auth/verify-otp', { email, otp }).then(res => res.data);

export const changePassword = ({ currentPassword, newPassword }) =>
  apiClient
    .post('/auth/change-password', {
      current_password: currentPassword,
      new_password: newPassword,
    })
    .then(res => res.data);

export const resetPassword = ({ resetToken, newPassword }) =>
  apiClient
    .post('/auth/reset-password', { reset_token: resetToken, new_password: newPassword })
    .then(res => res.data);

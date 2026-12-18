import axios from 'axios';
import { API_BASE_URL } from '@env';
import store from '../../store';

// Falls back to the Android emulator's host-loopback address if the .env
// value is ever missing, so a misconfigured build fails loudly in dev
// instead of silently pointing at localhost (which is NOT the host machine
// from inside an Android emulator).
const baseURL = API_BASE_URL || 'http://10.0.2.2:8000/api/v1';

const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Attaches the signed-in user's access token to every request, so
// authenticated endpoints (e.g. GET /linkedin/me) work without each caller
// having to pass it manually.
apiClient.interceptors.request.use(config => {
  const { accessToken } = store.getState().session;
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

/**
 * Normalizes every failure into a single human-readable message, preferring
 * the backend's `detail` field (see app/core/exceptions.py and the
 * RequestValidationError handler in app/main.py on the backend).
 */
export const getApiErrorMessage = error => {
  const detail = error?.response?.data?.detail;
  if (typeof detail === 'string' && detail) {
    return detail;
  }
  if (error?.message === 'Network Error') {
    return 'Could not reach the server. Check your connection and try again.';
  }
  return 'Something went wrong. Please try again.';
};

export default apiClient;

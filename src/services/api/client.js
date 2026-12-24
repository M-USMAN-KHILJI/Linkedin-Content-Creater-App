import axios from 'axios';
import { API_BASE_URL } from '@env';
import store from '../../store';
import { setSession, clearSession } from '../../store/slices/sessionSlice';
import {
  savePersistedSession,
  clearPersistedSession,
  loadPersistedSession,
} from '../../utils/persistedSession';

// Falls back to the Android emulator's host-loopback address if the .env
// value is ever missing, so a misconfigured build fails loudly in dev
// instead of silently pointing at localhost (which is NOT the host machine
// from inside an Android emulator).
export const baseURL = API_BASE_URL || 'http://10.0.2.2:8000/api/v1';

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

// Access tokens expire after ACCESS_TOKEN_EXPIRE_MINUTES (15 min on the
// backend), so any session active longer than that would otherwise fail
// every request with 401 forever. On a 401, use the stored refresh token to
// get a new pair and retry the original request once; `_retry` prevents an
// infinite loop if the refresh token itself is invalid/expired.
let refreshPromise = null;

const refreshSession = async () => {
  const { refreshToken } = store.getState().session;
  if (!refreshToken) {
    throw new Error('No refresh token available');
  }
  const response = await axios.post(`${baseURL}/auth/refresh`, {
    refresh_token: refreshToken,
  });
  const accessToken = response.data.access_token;
  const newRefreshToken = response.data.refresh_token;
  store.dispatch(setSession({ accessToken, refreshToken: newRefreshToken }));

  const persisted = await loadPersistedSession();
  if (persisted) {
    await savePersistedSession({
      accessToken,
      refreshToken: newRefreshToken,
      user: persisted.user,
    });
  }
  return accessToken;
};

apiClient.interceptors.response.use(
  response => response,
  async error => {
    const { config, response } = error;
    if (response?.status !== 401 || config?._retry) {
      throw error;
    }
    config._retry = true;

    try {
      refreshPromise = refreshPromise || refreshSession();
      const accessToken = await refreshPromise;
      config.headers.Authorization = `Bearer ${accessToken}`;
      return apiClient(config);
    } catch (refreshError) {
      store.dispatch(clearSession());
      await clearPersistedSession();
      throw error;
    } finally {
      refreshPromise = null;
    }
  },
);

/**
 * The backend returns its own files as a path (e.g. "/media/posts/xyz.jpg")
 * because its reachable host varies (emulator alias, LAN IP, adb reverse).
 */
export const toAbsoluteUrl = path => {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  return `${baseURL.replace(/\/api\/v1\/?$/, '')}${path}`;
};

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

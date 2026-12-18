import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'persisted_session_v1';

/**
 * Only called when the user checked "Remember Me" on Login. Stores the
 * session so SplashScreen can restore it and skip the Login screen on the
 * next app launch.
 */
export const savePersistedSession = async ({ accessToken, refreshToken, user }) => {
  const payload = JSON.stringify({ accessToken, refreshToken, user });
  await AsyncStorage.setItem(STORAGE_KEY, payload);
};

export const loadPersistedSession = async () => {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const clearPersistedSession = async () => {
  await AsyncStorage.removeItem(STORAGE_KEY);
};

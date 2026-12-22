import { teardownPushNotifications } from '../services/notifications/pushNotifications';
import { clearSession } from '../store/slices/sessionSlice';
import { clearPersistedSession } from './persistedSession';

const MAX_WAIT_MS = 3000;

/** Every slice holding user data also empties itself on `clearSession`. */
export const signOut = async dispatch => {
  // First, because it still needs the access token. Capped so that a slow
  // connection can't block signing out.
  await Promise.race([
    teardownPushNotifications(),
    new Promise(resolve => setTimeout(resolve, MAX_WAIT_MS)),
  ]);
  dispatch(clearSession());
  await clearPersistedSession();
};

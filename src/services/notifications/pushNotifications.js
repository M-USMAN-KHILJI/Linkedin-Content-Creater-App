import { PermissionsAndroid, Platform } from 'react-native';
import notifee, { AndroidImportance } from '@notifee/react-native';
import {
  AuthorizationStatus,
  getMessaging,
  getToken,
  onMessage,
  onTokenRefresh,
  requestPermission,
} from '@react-native-firebase/messaging';
import apiClient from '../api/client';
import { unregisterDeviceToken } from './notificationsApi';

export const registerDeviceToken = async token => {
  await apiClient.post('/notifications/device-tokens', {
    token,
    platform: Platform.OS,
  });
};

/** Stops this device from receiving the signed-out user's notifications. */
export const teardownPushNotifications = async () => {
  try {
    const token = await getToken(getMessaging());
    if (token) {
      await unregisterDeviceToken(token);
    }
  } catch (_err) {
    // Best effort: signing out must work without a connection.
  }
};

export const requestNotificationPermission = async () => {
  if (Platform.OS === 'android' && Platform.Version >= 33) {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
    if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
      return false;
    }
  }
  const messaging = getMessaging();
  const authStatus = await requestPermission(messaging);
  return (
    authStatus === AuthorizationStatus.AUTHORIZED ||
    authStatus === AuthorizationStatus.PROVISIONAL
  );
};

const showForegroundSystemNotification = async remoteMessage => {
  const title = remoteMessage?.notification?.title;
  const body = remoteMessage?.notification?.body;
  if (!title && !body) return;

  const channelId = await notifee.createChannel({
    id: 'default',
    name: 'Default Notifications',
    importance: AndroidImportance.HIGH,
  });

  await notifee.displayNotification({
    title: title || 'LinkedIn AI Studio',
    body: body || '',
    android: {
      channelId,
      importance: AndroidImportance.HIGH,
      pressAction: { id: 'default' },
    },
  });
};

export const initPushNotifications = async onForegroundMessage => {
  try {
    const hasPermission = await requestNotificationPermission();
    if (!hasPermission) return () => {};

    const messaging = getMessaging();
    const token = await getToken(messaging);
    if (token) {
      await registerDeviceToken(token);
    }

    const unsubscribeTokenRefresh = onTokenRefresh(messaging, async newToken => {
      try {
        await registerDeviceToken(newToken);
      } catch (_err) {
        // Best-effort token refresh
      }
    });

    const unsubscribeOnMessage = onMessage(messaging, async remoteMessage => {
      try {
        await showForegroundSystemNotification(remoteMessage);
      } catch (_err) {
        // Ignore if native module isn't linked yet
      }
      if (onForegroundMessage) {
        onForegroundMessage(remoteMessage);
      }
    });

    return () => {
      unsubscribeTokenRefresh();
      unsubscribeOnMessage();
    };
  } catch (_err) {
    return () => {};
  }
};

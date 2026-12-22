import apiClient, { toAbsoluteUrl } from '../api/client';

const PREFERENCE_FIELDS = {
  pushEnabled: 'push_enabled',
  postReady: 'post_ready',
  published: 'published',
  rejectedFailed: 'rejected_failed',
};

const mapProfile = data => ({
  name: data.name,
  email: data.email,
  avatarUri: toAbsoluteUrl(data.avatar_url),
  notificationPreferences: Object.fromEntries(
    Object.entries(PREFERENCE_FIELDS).map(([key, field]) => [
      key,
      data.notification_preferences[field],
    ]),
  ),
});

export const getProfile = async () => {
  const response = await apiClient.get('/users/me');
  return mapProfile(response.data);
};

/** `photoBase64` replaces the photo; `removePhoto` deletes it. */
export const saveProfile = async ({ name, photoBase64, removePhoto }) => {
  const response = await apiClient.patch(
    '/users/me',
    { name, photo_base64: photoBase64, remove_photo: removePhoto },
    { timeout: 60000 },
  );
  return mapProfile(response.data);
};

export const saveNotificationPreferences = async preferences => {
  const response = await apiClient.patch('/users/me', {
    notification_preferences: Object.fromEntries(
      Object.entries(PREFERENCE_FIELDS).map(([key, field]) => [
        field,
        preferences[key],
      ]),
    ),
  });
  return mapProfile(response.data);
};

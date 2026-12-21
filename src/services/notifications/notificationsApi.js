import apiClient from '../api/client';

const mapNotification = data => ({
  id: data.id,
  type: data.type,
  title: data.title,
  message: data.message,
  postId: data.postId || null,
  isRead: data.isRead,
  createdAt: data.createdAt,
});

export const listNotifications = async () => {
  const response = await apiClient.get('/notifications');
  return response.data.map(mapNotification);
};

export const getUnreadCount = async () => {
  const response = await apiClient.get('/notifications/unread-count');
  return response.data.count;
};

export const markAllNotificationsRead = async () => {
  await apiClient.post('/notifications/read-all');
};

export const clearAllNotificationsApi = async () => {
  await apiClient.delete('/notifications');
};

export const registerDeviceToken = async (token, platform = 'android') => {
  await apiClient.post('/notifications/device-tokens', { token, platform });
};

export const unregisterDeviceToken = async token => {
  await apiClient.delete(`/notifications/device-tokens/${encodeURIComponent(token)}`);
};

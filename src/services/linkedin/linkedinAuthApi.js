import apiClient from '../api/client';

export const getLinkedInAuthUrl = async () => {
  const response = await apiClient.get('/linkedin/auth-url');
  return response.data;
};

export const exchangeLinkedInCode = async code => {
  const response = await apiClient.post('/linkedin/exchange', { code });
  return response.data;
};

export const getLinkedInStatus = async () => {
  const response = await apiClient.get('/linkedin/me');
  return response.data;
};

export const disconnectLinkedInAccount = async () => {
  const response = await apiClient.delete('/linkedin/me');
  return response.data;
};

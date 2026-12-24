import axios from 'axios';
import { baseURL } from '../api/client';

// Kept only in memory and apart from the user session, so the admin has to
// sign in again after the app is closed. It opens nothing but the admin panel.
let adminToken = null;

export const setAdminToken = token => {
  adminToken = token;
};

const request = (method, path, data) =>
  axios({
    method,
    url: `${baseURL}/admin/api-keys${path}`,
    data,
    timeout: 60000,
    headers: { Authorization: `Bearer ${adminToken}` },
  }).then(res => res.data);

export const listApiKeys = async () =>
  (await request('get', '')).map(key => ({
    provider: key.provider,
    source: key.source,
    ending: key.ending,
    hasBackup: key.has_backup,
  }));

/** The backend tests the key first and keeps the old one if the test fails. */
export const saveApiKey = (provider, apiKey) =>
  request('put', `/${provider}`, { api_key: apiKey });

export const removeApiKey = provider => request('delete', `/${provider}`);

export const checkApiKey = provider => request('post', `/${provider}/check`);

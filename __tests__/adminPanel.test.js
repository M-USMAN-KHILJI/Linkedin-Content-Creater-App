import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';

import AdminPanelScreen from '../src/screens/Main/AdminPanel/Index';
import {
  checkApiKey,
  listApiKeys,
  saveApiKey,
  setAdminToken,
} from '../src/services/admin/adminApi';

const mockShowToast = jest.fn();
jest.mock('../src/context/ToastContext', () => ({
  useToast: () => ({ showToast: mockShowToast }),
}));
jest.mock('../src/services/api/client', () => ({
  getApiErrorMessage: error => error.message,
}));
jest.mock('../src/services/admin/adminApi', () => ({
  checkApiKey: jest.fn(),
  listApiKeys: jest.fn(),
  removeApiKey: jest.fn(),
  saveApiKey: jest.fn(),
  setAdminToken: jest.fn(),
}));

const key = (provider, source, ending) => ({ provider, source, ending, hasBackup: true });
const KEYS = [
  key('gemini', 'env', '1111'),
  key('tavily', 'panel', '2222'),
  key('pollinations', 'none', ''),
];

const open = async () => {
  const navigation = { replace: jest.fn() };
  const screen = await render(<AdminPanelScreen navigation={navigation} />);
  return { screen, navigation };
};

const typeKey = async (screen, value) => {
  const placeholder = 'New Gemini API key';
  fireEvent.changeText(screen.getByPlaceholderText(placeholder), value);
  await waitFor(() =>
    expect(screen.getByPlaceholderText(placeholder).props.value).toBe(value),
  );
  fireEvent.press(screen.getAllByText('Test & Save')[0]);
};

describe('Admin Panel', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    listApiKeys.mockResolvedValue(KEYS);
  });

  it('shows where each key comes from', async () => {
    const { screen } = await open();
    await waitFor(() => expect(screen.getByText(/own key, ending in 1111/)).toBeTruthy());
    expect(screen.getByText(/added here, ending in 2222/)).toBeTruthy();
    expect(screen.getByText('No key added yet')).toBeTruthy();
    expect(screen.getAllByText('Remove key')).toHaveLength(1);
  });

  it('saves a new key and clears the box', async () => {
    saveApiKey.mockResolvedValueOnce({ status: 'working', message: 'This key works.' });
    const { screen } = await open();
    await waitFor(() => expect(screen.getByText('Gemini')).toBeTruthy());
    await typeKey(screen, ' new-key ');
    await waitFor(() => expect(screen.getByText('Saved. This key works.')).toBeTruthy());
    expect(saveApiKey).toHaveBeenCalledWith('gemini', 'new-key');
    expect(listApiKeys).toHaveBeenCalledTimes(2);
    expect(screen.getByPlaceholderText('New Gemini API key').props.value).toBe('');
  });

  it('keeps the text and shows why a key was refused', async () => {
    saveApiKey.mockRejectedValueOnce(new Error('This key was not accepted.'));
    const { screen } = await open();
    await waitFor(() => expect(screen.getByText('Gemini')).toBeTruthy());
    await typeKey(screen, 'bad-key');
    await waitFor(() => expect(screen.getByText('This key was not accepted.')).toBeTruthy());
    expect(screen.getByPlaceholderText('New Gemini API key').props.value).toBe('bad-key');
  });

  it('checks the current key', async () => {
    checkApiKey.mockResolvedValueOnce({ status: 'limit_reached', message: 'Limit reached.' });
    const { screen } = await open();
    await waitFor(() => expect(screen.getByText('Tavily')).toBeTruthy());
    fireEvent.press(screen.getAllByText('Check current key')[1]);
    await waitFor(() => expect(screen.getByText('Limit reached.')).toBeTruthy());
    expect(checkApiKey).toHaveBeenCalledWith('tavily');
  });

  it('returns to sign-in when the admin session has ended', async () => {
    listApiKeys.mockRejectedValueOnce(
      Object.assign(new Error('Please sign in as admin again'), { response: { status: 401 } }),
    );
    const { navigation } = await open();
    await waitFor(() => expect(navigation.replace).toHaveBeenCalledWith('Login'));
    expect(setAdminToken).toHaveBeenCalledWith(null);
  });
});

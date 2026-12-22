import React from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, waitFor } from '@testing-library/react-native';

import ChangePasswordScreen from '../src/screens/Main/ChangePassword/Index';
import PostsScreen from '../src/screens/Main/Posts/Index';
import { changePassword } from '../src/services/auth/authApi';
import { listPosts } from '../src/services/content/postsApi';
import contentReducer, { setPosts } from '../src/store/slices/contentSlice';
import linkedinReducer, { setLinkedInAccount } from '../src/store/slices/linkedinSlice';
import { clearSession } from '../src/store/slices/sessionSlice';
import userReducer, { updateProfile } from '../src/store/slices/userSlice';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: effect => require('react').useEffect(effect, [effect]),
}));
jest.mock('../src/services/api/client', () => ({
  getApiErrorMessage: error => error.message,
}));
jest.mock('../src/services/content/postsApi', () => ({ listPosts: jest.fn() }));
jest.mock('../src/services/auth/authApi', () => ({ changePassword: jest.fn() }));

const POST = {
  postId: '1',
  topic: 'Real topic',
  postText: 'Real text',
  status: 'PUBLISHED',
  sourcesCount: 1,
  updatedAt: new Date().toISOString(),
};

const buildStore = () =>
  configureStore({
    reducer: { content: contentReducer, linkedin: linkedinReducer, user: userReducer },
  });

const renderPosts = () =>
  render(
    <Provider store={buildStore()}>
      <PostsScreen />
    </Provider>,
  );

describe('My Posts', () => {
  it('shows the posts from the backend', async () => {
    listPosts.mockResolvedValueOnce([POST]);
    const { getByText } = await renderPosts();
    await waitFor(() => expect(getByText('Real topic')).toBeTruthy());
    expect(getByText('Just now')).toBeTruthy();
  });

  it('shows the error instead of made-up posts when the backend is down', async () => {
    listPosts.mockRejectedValueOnce(new Error('Could not reach the server.'));
    const { getByText } = await renderPosts();
    await waitFor(() => expect(getByText('Could not reach the server.')).toBeTruthy());
  });
});

describe('Change Password', () => {
  const fillAndSubmit = async screen => {
    const type = async (placeholder, text) => {
      fireEvent.changeText(screen.getByPlaceholderText(placeholder), text);
      await waitFor(() =>
        expect(screen.getByPlaceholderText(placeholder).props.value).toBe(text),
      );
    };
    await type('Current password', 'OldPassword1');
    await type('New password', 'NewPassword1');
    await type('Re-enter new password', 'NewPassword1');
    fireEvent.press(screen.getByText('Update Password'));
  };

  it('sends both passwords to the backend and shows its error', async () => {
    changePassword.mockRejectedValueOnce(new Error('Current password is incorrect'));
    const screen = await render(<ChangePasswordScreen navigation={{ goBack: jest.fn() }} />);
    await fillAndSubmit(screen);
    await waitFor(() =>
      expect(screen.getByText('Current password is incorrect')).toBeTruthy(),
    );
    expect(changePassword).toHaveBeenCalledWith({
      currentPassword: 'OldPassword1',
      newPassword: 'NewPassword1',
    });
  });
});

it("signing out removes the user's data", () => {
  const store = buildStore();
  const empty = store.getState();
  store.dispatch(setPosts([POST]));
  store.dispatch(setLinkedInAccount({ connected: true, name: 'Sam' }));
  store.dispatch(updateProfile({ name: 'Sam', email: 's@example.com' }));
  store.dispatch(clearSession());
  expect(store.getState()).toEqual(empty);
});

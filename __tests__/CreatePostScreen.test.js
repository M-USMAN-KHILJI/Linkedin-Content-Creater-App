import React from 'react';
import { Linking } from 'react-native';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { render, fireEvent, waitFor } from '@testing-library/react-native';

import CreatePostScreen from '../src/screens/Main/CreatePost/Index';
import contentReducer from '../src/store/slices/contentSlice';
import linkedinReducer from '../src/store/slices/linkedinSlice';
import { generatePost, updatePostStatus } from '../src/services/content/postsApi';

jest.mock('../src/services/content/postsApi', () => ({
  generatePost: jest.fn(),
  updatePostStatus: jest.fn(),
  listPosts: jest.fn(),
}));

const buildStore = (overrides = {}) =>
  configureStore({
    reducer: { content: contentReducer, linkedin: linkedinReducer },
    preloadedState: {
      content: { savedPrompt: '', savePromptEnabled: false, posts: [] },
      linkedin: {
        connected: true,
        memberName: 'Usman Khilji',
        email: 'uk4790907@gmail.com',
        avatarUrl: null,
        headline: '',
      },
      ...overrides,
    },
  });

const renderScreen = async (store = buildStore()) =>
  render(
    <Provider store={store}>
      <CreatePostScreen />
    </Provider>,
  );

// changeText commits asynchronously under concurrent rendering, so a press
// fired right after it can still see the old (empty) value unless we wait
// for the input to reflect it first.
const typePrompt = async (getByPlaceholderText, text) => {
  const input = getByPlaceholderText(/Write about how AI agents/i);
  fireEvent.changeText(input, text);
  await waitFor(() => {
    expect(input.props.value).toBe(text);
  });
};

const samplePost = {
  postId: 'post_123',
  topic: 'the biggest recent breakthroughs in AI agents',
  postText: 'AI agents are reshaping how teams work.',
  hashtags: ['#AI', '#Innovation'],
  imageUrl: 'http://10.45.70.104:8000/media/posts/post_123.jpg',
  sources: [{ title: 'Example Source', url: 'https://www.example.com/news/1' }],
  status: 'PENDING_APPROVAL',
  version: 1,
  sourcesCount: 1,
  updatedAt: '2026-12-19T00:00:00Z',
};

describe('CreatePostScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('shows a validation error and never calls the API for a short prompt', async () => {
    const { getByText } = await renderScreen();

    fireEvent.press(getByText('Generate Post'));

    await waitFor(() => {
      expect(
        getByText('Please enter a topic or prompt for the AI to research.'),
      ).toBeTruthy();
    });
    expect(generatePost).not.toHaveBeenCalled();
  });

  it('runs the research -> draft -> image pipeline and shows the generated post', async () => {
    generatePost.mockResolvedValueOnce(samplePost);

    const { getByText, getByPlaceholderText } = await renderScreen();

    await typePrompt(
      getByPlaceholderText,
      'the biggest recent breakthroughs in AI agents',
    );
    fireEvent.press(getByText('Generate Post'));

    await waitFor(() => {
      expect(generatePost).toHaveBeenCalledWith(
        'the biggest recent breakthroughs in AI agents',
      );
    });

    await waitFor(() => {
      expect(getByText('AI agents are reshaping how teams work.')).toBeTruthy();
    });

    expect(getByText('#AI')).toBeTruthy();
    expect(getByText('Generated Post Preview')).toBeTruthy();
  });

  it('lists the sources with their website and opens one when tapped', async () => {
    const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);
    generatePost.mockResolvedValueOnce(samplePost);

    const { getByText, getByPlaceholderText } = await renderScreen();

    await typePrompt(getByPlaceholderText, 'AI agents this year');
    fireEvent.press(getByText('Generate Post'));

    await waitFor(() => {
      expect(getByText('1. Example Source')).toBeTruthy();
    });
    expect(getByText('example.com')).toBeTruthy();

    fireEvent.press(getByText('1. Example Source'));
    expect(openURL).toHaveBeenCalledWith('https://www.example.com/news/1');
    openURL.mockRestore();
  });

  it('shows the backend error message and lets the user retry when generation fails', async () => {
    generatePost.mockRejectedValueOnce({
      response: { data: { detail: 'Research step failed: Tavily timed out' } },
    });

    const { getByText, getByPlaceholderText } = await renderScreen();

    await typePrompt(
      getByPlaceholderText,
      'the biggest recent breakthroughs in AI agents',
    );
    fireEvent.press(getByText('Generate Post'));

    await waitFor(() => {
      expect(getByText('Research step failed: Tavily timed out')).toBeTruthy();
    });

    // The form should be back, so the user can edit the prompt and retry.
    expect(getByText('Generate Post')).toBeTruthy();
  });

  it('persists Accept & Publish as PUBLISHED for the generated post', async () => {
    generatePost.mockResolvedValueOnce(samplePost);
    updatePostStatus.mockResolvedValueOnce({ ...samplePost, status: 'PUBLISHED' });

    const { getByText, getByPlaceholderText } = await renderScreen();

    await typePrompt(
      getByPlaceholderText,
      'the biggest recent breakthroughs in AI agents',
    );
    fireEvent.press(getByText('Generate Post'));

    await waitFor(() => {
      expect(getByText('Accept & Publish')).toBeTruthy();
    });

    fireEvent.press(getByText('Accept & Publish'));

    await waitFor(() => {
      expect(updatePostStatus).toHaveBeenCalledWith('post_123', 'PUBLISHED');
    });
  });

  it('opens the connect-LinkedIn prompt instead of generating when LinkedIn is not connected', async () => {
    const { getByText, getByPlaceholderText, queryByText } = await renderScreen(
      buildStore({
        linkedin: { connected: false, memberName: '', email: '', avatarUrl: null, headline: '' },
      }),
    );

    await typePrompt(
      getByPlaceholderText,
      'the biggest recent breakthroughs in AI agents',
    );
    fireEvent.press(getByText('Generate Post'));

    await waitFor(() => {
      expect(queryByText('Connect Your LinkedIn Account')).toBeTruthy();
    });
    expect(generatePost).not.toHaveBeenCalled();
  });
});

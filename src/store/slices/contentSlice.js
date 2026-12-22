import { createSlice } from '@reduxjs/toolkit';
import { clearSession } from './sessionSlice';

const initialState = {
  savedPrompt: '',
  savePromptEnabled: false,
  posts: [],
};

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    setSavedPromptConfig(state, action) {
      const { prompt, save } = action.payload;
      state.savePromptEnabled = Boolean(save);
      state.savedPrompt = save ? (prompt || '').trim() : '';
    },
    clearSavedPrompt(state) {
      state.savedPrompt = '';
      state.savePromptEnabled = false;
    },
    setPosts(state, action) {
      state.posts = action.payload;
    },
    addGeneratedPost(state, action) {
      // The list may already have been reloaded with this post in it.
      state.posts = [
        action.payload,
        ...state.posts.filter(p => p.postId !== action.payload.postId),
      ];
    },
    // Overwrites a post with the backend's response after a status change
    // that involves a real side effect (e.g. publishing to LinkedIn), so the
    // UI reflects what actually happened (PUBLISHED or FAILED) rather than
    // an optimistic guess.
    replacePost(state, action) {
      const updated = action.payload;
      const index = state.posts.findIndex(p => p.postId === updated.postId);
      if (index !== -1) {
        state.posts[index] = updated;
      }
    },
  },
  // One user's posts must not stay on screen for the next one.
  extraReducers: builder => builder.addCase(clearSession, () => initialState),
});

export const {
  setSavedPromptConfig,
  clearSavedPrompt,
  setPosts,
  addGeneratedPost,
  replacePost,
} = contentSlice.actions;

export default contentSlice.reducer;

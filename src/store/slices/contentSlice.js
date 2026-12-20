import { createSlice } from '@reduxjs/toolkit';
import {
  MOCK_POSTS,
  POST_STATUS,
} from '../../services/content/mockDashboardData';

const initialState = {
  savedPrompt: '',
  savePromptEnabled: false,
  posts: MOCK_POSTS,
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
    addGeneratedPost(state, action) {
      state.posts.unshift(action.payload);
    },
    updatePostStatus(state, action) {
      const { postId, status } = action.payload;
      const target = state.posts.find(p => p.postId === postId);
      if (target) {
        // Never allow transitioning a REJECTED version directly to PUBLISHED
        if (
          target.status === POST_STATUS.REJECTED &&
          (status === POST_STATUS.APPROVED || status === POST_STATUS.PUBLISHED)
        ) {
          return;
        }
        target.status = status;
        target.updatedAt = 'Just now';
      }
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
});

export const {
  setSavedPromptConfig,
  clearSavedPrompt,
  addGeneratedPost,
  updatePostStatus,
  replacePost,
} = contentSlice.actions;

export default contentSlice.reducer;

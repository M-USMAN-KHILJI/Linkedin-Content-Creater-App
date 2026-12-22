import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useDispatch } from 'react-redux';

import { getApiErrorMessage } from '../services/api/client';
import { listPosts } from '../services/content/postsApi';
import { setPosts } from '../store/slices/contentSlice';

/** Loads the user's posts from the backend every time the screen is opened. */
export const useLoadPosts = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const reload = useCallback(async () => {
    try {
      dispatch(setPosts(await listPosts()));
      setError('');
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setIsLoading(false);
    }
  }, [dispatch]);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  return { isLoading, error, reload };
};

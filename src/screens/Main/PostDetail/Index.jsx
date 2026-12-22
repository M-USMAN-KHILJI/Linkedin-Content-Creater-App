import React from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import AppText from '../../../components/common/AppText/Index';
import AppTouchable from '../../../components/common/AppTouchable/Index';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft } from 'lucide-react-native';

import PostPreviewCard from '../../../components/post/PostPreviewCard/Index';
import { COLORS, wp } from '../../../constants/Display';
import { getApiErrorMessage } from '../../../services/api/client';
import { updatePostStatus as updatePostStatusApi } from '../../../services/content/postsApi';
import { POST_STATUS } from '../../../services/content/postStatus';
import { useToast } from '../../../context/ToastContext';
import { replacePost } from '../../../store/slices/contentSlice';
import styles from './Style';

const PostDetailScreen = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const { postId } = route?.params || {};
  const post = useSelector(state =>
    state.content.posts.find(item => item.postId === postId),
  );

  const handleAccept = async target => {
    // Publishing is a real network call to LinkedIn, so show a PUBLISHING
    // state and wait for the backend's actual result (PUBLISHED or FAILED)
    // instead of assuming success.
    dispatch(
      replacePost({ ...target, status: POST_STATUS.PUBLISHING, errorMessage: null }),
    );

    try {
      const updated = await updatePostStatusApi(target.postId, POST_STATUS.PUBLISHED);
      dispatch(replacePost(updated));
    } catch (error) {
      dispatch(
        replacePost({
          ...target,
          status: POST_STATUS.FAILED,
          errorMessage: getApiErrorMessage(error),
        }),
      );
    }
  };

  const handleReject = async target => {
    try {
      dispatch(
        replacePost(await updatePostStatusApi(target.postId, POST_STATUS.REJECTED)),
      );
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <AppTouchable
          activeOpacity={0.7}
          onPress={() => navigation?.goBack?.()}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <ArrowLeft size={wp(5.6)} color={COLORS.textPrimary} />
        </AppTouchable>
        <AppText style={styles.headerTitle}>Post Details</AppText>
        <View style={styles.headerSpacer} />
      </View>

      {post ? (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <PostPreviewCard
            post={post}
            onAccept={handleAccept}
            onReject={handleReject}
          />
        </ScrollView>
      ) : (
        <View style={styles.notFound}>
          <AppText style={styles.notFoundText}>This post could not be found.</AppText>
        </View>
      )}
    </SafeAreaView>
  );
};

export default PostDetailScreen;

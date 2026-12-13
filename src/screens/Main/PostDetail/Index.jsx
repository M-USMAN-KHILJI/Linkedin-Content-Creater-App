import React from 'react';
import { ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft } from 'lucide-react-native';

import PostPreviewCard from '../../../components/post/PostPreviewCard/Index';
import { COLORS, wp } from '../../../constants/Display';
import { POST_STATUS } from '../../../services/content/mockDashboardData';
import { updatePostStatus } from '../../../store/slices/contentSlice';
import styles from './Style';

const PostDetailScreen = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const { postId } = route?.params || {};
  const post = useSelector(state =>
    state.content.posts.find(item => item.postId === postId),
  );

  const handleAccept = target => {
    dispatch(
      updatePostStatus({ postId: target.postId, status: POST_STATUS.PUBLISHED }),
    );
  };

  const handleReject = target => {
    dispatch(
      updatePostStatus({ postId: target.postId, status: POST_STATUS.REJECTED }),
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation?.goBack?.()}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <ArrowLeft size={wp(5.6)} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Post Details</Text>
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
          <Text style={styles.notFoundText}>This post could not be found.</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default PostDetailScreen;

import React, { useCallback, useMemo, useState } from 'react';
import { Linking, RefreshControl, ScrollView, StatusBar, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AppText from '../../../components/common/AppText/Index';
import AppTouchable from '../../../components/common/AppTouchable/Index';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import {
  CheckCircle2,
  Clock,
  FileEdit,
  Link2,
  XCircle,
} from 'lucide-react-native';

import AppModal from '../../../components/common/AppModal/Index';
import DashboardHeader from '../../../components/dashboard/DashboardHeader/Index';
import GenerationStatusBanner from '../../../components/dashboard/GenerationStatusBanner/Index';
import HeroCreateCard from '../../../components/dashboard/HeroCreateCard/Index';
import LinkedInStatusCard from '../../../components/dashboard/LinkedInStatusCard/Index';
import RecentPostCard from '../../../components/dashboard/RecentPostCard/Index';
import StatsCard from '../../../components/dashboard/StatsCard/Index';
import { COLORS, wp } from '../../../constants/Display';
import { POST_STATUS } from '../../../services/content/postStatus';
import { useToast } from '../../../context/ToastContext';
import { getApiErrorMessage } from '../../../services/api/client';
import {
  disconnectLinkedInAccount,
  getLinkedInAuthUrl,
} from '../../../services/linkedin/linkedinAuthApi';
import { disconnectLinkedIn } from '../../../store/slices/linkedinSlice';
import { useLoadPosts } from '../../../hooks/useLoadPosts';
import { signOut } from '../../../utils/signOut';
import { toRelativeTime } from '../../../utils/relativeTime';
import {
  getUnreadCount,
  listNotifications,
} from '../../../services/notifications/notificationsApi';
import {
  setNotifications,
  setUnreadCount,
} from '../../../store/slices/notificationsSlice';
import styles from './Style';

const GENERATING_STAGE_LABEL = {
  [POST_STATUS.RESEARCHING]: 'Researching verified web sources...',
  [POST_STATUS.GENERATING]: 'Drafting your post and image...',
};

const RECENT_POSTS_COUNT = 5;

const DashboardScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const [refreshing, setRefreshing] = useState(false);
  const linkedInAccount = useSelector(state => state.linkedin);
  const user = useSelector(state => state.user);
  const posts = useSelector(state => state.content.posts);
  const { isLoading, error: postsError, reload: reloadPosts } = useLoadPosts();
  const notifications = useSelector(state => state.notifications.items);
  const unreadCount = useSelector(state => state.notifications.unreadCount);
  const [isLinkedInModalVisible, setIsLinkedInModalVisible] = useState(false);
  const [isLinkedInBusy, setIsLinkedInBusy] = useState(false);

  const activeGeneratingPost = useMemo(
    () =>
      posts.find(
        post =>
          post.status === POST_STATUS.RESEARCHING ||
          post.status === POST_STATUS.GENERATING,
      ),
    [posts],
  );
  const latestPost = posts[0];

  const counts = useMemo(() => {
    return posts.reduce(
      (acc, item) => {
        if (item.status === POST_STATUS.DRAFT) {
          acc.drafts += 1;
        } else if (item.status === POST_STATUS.PENDING_APPROVAL) {
          acc.pending += 1;
        } else if (item.status === POST_STATUS.PUBLISHED) {
          acc.published += 1;
        } else if (item.status === POST_STATUS.REJECTED) {
          acc.rejected += 1;
        }
        return acc;
      },
      { drafts: 0, pending: 0, published: 0, rejected: 0 },
    );
  }, [posts]);

  const loadNotifications = useCallback(async () => {
    try {
      const [items, count] = await Promise.all([
        listNotifications(),
        getUnreadCount(),
      ]);
      dispatch(setNotifications(items));
      dispatch(setUnreadCount(count));
    } catch (error) {
      // Non-fatal: the bell icon just keeps showing whatever it last had.
    }
  }, [dispatch]);

  useFocusEffect(
    useCallback(() => {
      loadNotifications();
    }, [loadNotifications]),
  );

  const handleRefresh = () => {
    setRefreshing(true);
    Promise.all([loadNotifications(), reloadPosts()]).finally(() =>
      setRefreshing(false),
    );
  };

  const handleCreatePost = () => {
    navigation?.navigate?.('Create');
  };

  const handleOpenPosts = filterStatus => {
    navigation?.navigate?.('Posts', { filterStatus });
  };

  const handleOpenProfile = () => {
    navigation?.navigate?.('Profile');
  };

  const handleLinkedInCardPress = () => {
    setIsLinkedInModalVisible(true);
  };

  const handleCloseLinkedInModal = () => {
    setIsLinkedInModalVisible(false);
  };

  const handleConnectLinkedIn = async () => {
    setIsLinkedInBusy(true);
    try {
      const { authorization_url } = await getLinkedInAuthUrl();
      await Linking.openURL(authorization_url);
      setIsLinkedInModalVisible(false);
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    } finally {
      setIsLinkedInBusy(false);
    }
  };

  const handleDisconnectLinkedIn = async () => {
    setIsLinkedInBusy(true);
    try {
      await disconnectLinkedInAccount();
      dispatch(disconnectLinkedIn());
      showToast('LinkedIn account disconnected.', 'success');
    } catch (error) {
      showToast(getApiErrorMessage(error), 'error');
    } finally {
      setIsLinkedInBusy(false);
      setIsLinkedInModalVisible(false);
    }
  };

  const handleSeeAllNotifications = () => {
    navigation?.navigate?.('NotificationHistory');
  };

  const handleLogout = async () => {
    await signOut(dispatch);
    navigation?.getParent?.()?.replace?.('Login');
  };

  const handleActiveJobPress = () => {
    navigation?.navigate?.('Create');
  };

  const handlePostPress = post => {
    navigation?.navigate?.('PostDetail', { postId: post.postId });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        }
      >
        <DashboardHeader
          userName={user.name}
          avatarUri={user.avatarUri}
          unreadCount={unreadCount}
          notifications={notifications.slice(0, 4).map(item => ({
            ...item,
            timestamp: toRelativeTime(item.createdAt),
          }))}
          onSeeAllNotifications={handleSeeAllNotifications}
          onProfilePress={handleOpenProfile}
          onLogoutPress={handleLogout}
        />

        <LinkedInStatusCard
          connected={linkedInAccount.connected}
          memberName={linkedInAccount.memberName}
          onPress={handleLinkedInCardPress}
        />

        <HeroCreateCard onCreatePress={handleCreatePost} />

        {activeGeneratingPost ? (
          <View style={styles.sectionBlock}>
            <AppText style={styles.sectionTitle}>Active Generation</AppText>
            <GenerationStatusBanner
              job={{
                status: activeGeneratingPost.status,
                topic: activeGeneratingPost.topic,
                stageLabel:
                  GENERATING_STAGE_LABEL[activeGeneratingPost.status] ||
                  'Working on your post...',
              }}
              onPress={handleActiveJobPress}
            />
          </View>
        ) : latestPost ? (
          <View style={styles.sectionBlock}>
            <AppText style={styles.sectionTitle}>Latest Post</AppText>
            <RecentPostCard post={latestPost} onPress={handlePostPress} />
          </View>
        ) : null}

        <View style={styles.sectionBlock}>
          <AppText style={styles.sectionTitle}>Content Overview</AppText>
          <View style={styles.statsRow}>
            <StatsCard
              icon={<Clock size={wp(5)} color={COLORS.warning} />}
              accentBg={COLORS.warningLight}
              count={counts.pending}
              label="Pending Approval"
              onPress={() => handleOpenPosts(POST_STATUS.PENDING_APPROVAL)}
            />
            <StatsCard
              icon={<FileEdit size={wp(5)} color={COLORS.primary} />}
              accentBg={COLORS.primaryLight}
              count={counts.drafts}
              label="Drafts"
              onPress={() => handleOpenPosts(POST_STATUS.DRAFT)}
            />
          </View>

          <View style={[styles.statsRow, styles.statsRowLast]}>
            <StatsCard
              icon={<CheckCircle2 size={wp(5)} color={COLORS.success} />}
              accentBg={COLORS.successLight}
              count={counts.published}
              label="Published"
              onPress={() => handleOpenPosts(POST_STATUS.PUBLISHED)}
            />
            <StatsCard
              icon={<XCircle size={wp(5)} color={COLORS.error} />}
              accentBg={COLORS.errorLight}
              count={counts.rejected}
              label="Rejected"
              onPress={() => handleOpenPosts(POST_STATUS.REJECTED)}
            />
          </View>
        </View>

        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeaderRow}>
            <AppText style={styles.sectionTitle}>Recent Posts</AppText>
            <AppTouchable
              activeOpacity={0.7}
              onPress={() => handleOpenPosts()}
            >
              <AppText style={styles.seeAllText}>See All</AppText>
            </AppTouchable>
          </View>

          {posts.length === 0 ? (
            <View style={styles.emptyCard}>
              <AppText style={styles.emptyTitle}>
                {isLoading
                  ? 'Loading your posts...'
                  : postsError
                  ? 'Your posts could not be loaded'
                  : 'No posts yet'}
              </AppText>
              <AppText style={styles.emptySubtitle}>
                {isLoading
                  ? ''
                  : postsError ||
                    'Tap Create Post above to generate your first researched LinkedIn post.'}
              </AppText>
            </View>
          ) : (
            posts.slice(0, RECENT_POSTS_COUNT).map(post => (
              <RecentPostCard
                key={post.postId}
                post={post}
                onPress={handlePostPress}
              />
            ))
          )}
        </View>
      </ScrollView>

      <AppModal
        visible={isLinkedInModalVisible}
        onClose={handleCloseLinkedInModal}
        variant="center"
        icon={<Link2 size={wp(7)} color={COLORS.primary} />}
        title={
          linkedInAccount.connected
            ? 'LinkedIn Account Connected'
            : 'Connect LinkedIn'
        }
        message={
          linkedInAccount.connected
            ? `Connected as ${linkedInAccount.memberName}.`
            : 'Connect your LinkedIn profile via LinkedIn OAuth before publishing approved posts.'
        }
        actions={[
          {
            label: linkedInAccount.connected ? 'Disconnect' : 'Connect LinkedIn',
            style: linkedInAccount.connected ? 'destructive' : undefined,
            onPress: linkedInAccount.connected
              ? handleDisconnectLinkedIn
              : handleConnectLinkedIn,
            loading: isLinkedInBusy,
          },
          {
            label: 'Close',
            style: 'cancel',
            onPress: handleCloseLinkedInModal,
          },
        ]}
      />
    </SafeAreaView>
  );
};

export default DashboardScreen;

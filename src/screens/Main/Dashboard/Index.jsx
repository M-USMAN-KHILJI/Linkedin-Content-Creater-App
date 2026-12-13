import React, { useMemo, useState } from 'react';
import {
  Alert,
  RefreshControl,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import {
  CheckCircle2,
  Clock,
  FileEdit,
  XCircle,
} from 'lucide-react-native';

import DashboardHeader from '../../../components/dashboard/DashboardHeader/Index';
import GenerationStatusBanner from '../../../components/dashboard/GenerationStatusBanner/Index';
import HeroCreateCard from '../../../components/dashboard/HeroCreateCard/Index';
import LinkedInStatusCard from '../../../components/dashboard/LinkedInStatusCard/Index';
import RecentPostCard from '../../../components/dashboard/RecentPostCard/Index';
import StatsCard from '../../../components/dashboard/StatsCard/Index';
import { COLORS, wp } from '../../../constants/Display';
import {
  MOCK_ACTIVE_JOB,
  POST_STATUS,
} from '../../../services/content/mockDashboardData';
import { toggleLinkedInConnection } from '../../../store/slices/linkedinSlice';
import styles from './Style';

const DashboardScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const [refreshing, setRefreshing] = useState(false);
  const linkedInAccount = useSelector(state => state.linkedin);
  const posts = useSelector(state => state.content.posts);
  const [activeJob] = useState(MOCK_ACTIVE_JOB);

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

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 650);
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
    Alert.alert(
      linkedInAccount.connected
        ? 'LinkedIn Account Connected'
        : 'Connect LinkedIn',
      linkedInAccount.connected
        ? `Connected as ${linkedInAccount.memberName}. Dedicated LinkedIn OAuth management will be on the LinkedIn Account screen.`
        : 'Connect your LinkedIn profile via backend OAuth before publishing approved posts.',
      [
        {
          text: linkedInAccount.connected
            ? 'Simulate Disconnect'
            : 'Simulate Connect',
          onPress: () => dispatch(toggleLinkedInConnection()),
        },
        { text: 'Close', style: 'cancel' },
      ],
    );
  };

  const handleNotificationsPress = () => {
    Alert.alert(
      'Notifications',
      '1 post is waiting for your approval and 1 topic is currently researching.',
    );
  };

  const handleActiveJobPress = () => {
    Alert.alert(
      'Generation In Progress',
      `${activeJob.topic}\n\nStage: ${activeJob.stageLabel}`,
    );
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
          userName={linkedInAccount.memberName || 'Creator'}
          unreadCount={2}
          onNotificationsPress={handleNotificationsPress}
          onProfilePress={handleOpenProfile}
        />

        <LinkedInStatusCard
          connected={linkedInAccount.connected}
          memberName={linkedInAccount.memberName}
          headline={linkedInAccount.headline}
          onPress={handleLinkedInCardPress}
        />

        <HeroCreateCard onCreatePress={handleCreatePost} />

        {activeJob ? (
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>Active Generation</Text>
            <GenerationStatusBanner
              job={activeJob}
              onPress={handleActiveJobPress}
            />
          </View>
        ) : null}

        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Content Overview</Text>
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
            <Text style={styles.sectionTitle}>Recent Posts</Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => handleOpenPosts()}
            >
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {posts.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>No posts yet</Text>
              <Text style={styles.emptySubtitle}>
                Tap Create Post above to generate your first researched LinkedIn
                post.
              </Text>
            </View>
          ) : (
            posts.map(post => (
              <RecentPostCard
                key={post.postId}
                post={post}
                onPress={handlePostPress}
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DashboardScreen;

import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, RefreshControl, StatusBar, View } from 'react-native';
import AppText from '../../../components/common/AppText/Index';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import { Inbox, Search, X } from 'lucide-react-native';

import CustomInput from '../../../components/CustomInput/Index';
import FilterChip from '../../../components/common/FilterChip/Index';
import RecentPostCard from '../../../components/dashboard/RecentPostCard/Index';
import { COLORS, wp } from '../../../constants/Display';
import { useLoadPosts } from '../../../hooks/useLoadPosts';
import { POST_STATUS } from '../../../services/content/postStatus';
import styles from './Style';

const FILTERS = [
  { key: 'ALL', label: 'All' },
  { key: POST_STATUS.PENDING_APPROVAL, label: 'Pending' },
  { key: POST_STATUS.PUBLISHED, label: 'Accepted' },
  { key: POST_STATUS.REJECTED, label: 'Rejected' },
  { key: POST_STATUS.DRAFT, label: 'Draft' },
];

const PostsScreen = ({ route, navigation }) => {
  const posts = useSelector(state => state.content.posts);
  const { isLoading, error, reload } = useLoadPosts();
  const [refreshing, setRefreshing] = useState(false);

  const [activeFilter, setActiveFilter] = useState(
    route?.params?.filterStatus || 'ALL',
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (route?.params?.filterStatus) {
      setActiveFilter(route.params.filterStatus);
    }
  }, [route?.params?.filterStatus]);

  const counts = useMemo(() => {
    return FILTERS.reduce((acc, filter) => {
      acc[filter.key] =
        filter.key === 'ALL'
          ? posts.length
          : posts.filter(post => post.status === filter.key).length;
      return acc;
    }, {});
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const trimmedQuery = searchQuery.trim().toLowerCase();

    return posts.filter(post => {
      const matchesFilter =
        activeFilter === 'ALL' || post.status === activeFilter;
      if (!matchesFilter) {
        return false;
      }

      if (!trimmedQuery) {
        return true;
      }

      const haystack = `${post.topic} ${post.postText}`.toLowerCase();
      return haystack.includes(trimmedQuery);
    });
  }, [posts, activeFilter, searchQuery]);

  const activeFilterLabel =
    FILTERS.find(filter => filter.key === activeFilter)?.label || 'All';

  const handleOpenPost = post => {
    navigation?.navigate?.('PostDetail', { postId: post.postId });
  };

  const handleRefresh = () => {
    setRefreshing(true);
    reload().finally(() => setRefreshing(false));
  };

  const renderEmptyState = () => {
    if (posts.length === 0 && (isLoading || error)) {
      return (
        <View style={styles.emptyState}>
          <AppText style={styles.emptyTitle}>
            {isLoading ? 'Loading your posts...' : 'Your posts could not be loaded'}
          </AppText>
          {error ? <AppText style={styles.emptySubtitle}>{error}</AppText> : null}
        </View>
      );
    }

    const hasQuery = searchQuery.trim().length > 0;
    return (
      <View style={styles.emptyState}>
        <View style={styles.emptyIconCircle}>
          <Inbox size={wp(8)} color={COLORS.primary} />
        </View>
        <AppText style={styles.emptyTitle}>
          {hasQuery ? 'No matching posts' : `No ${activeFilterLabel} posts`}
        </AppText>
        <AppText style={styles.emptySubtitle}>
          {hasQuery
            ? `Nothing found for "${searchQuery.trim()}". Try a different keyword or clear the search.`
            : activeFilter === 'ALL'
            ? 'Posts you generate from Create will show up here.'
            : `You don't have any posts with the "${activeFilterLabel}" status yet.`}
        </AppText>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <AppText style={styles.title}>My Posts</AppText>
        <AppText style={styles.subtitle}>
          Track drafts, pending approvals, accepted, and rejected posts.
        </AppText>
      </View>

      <View style={styles.searchWrapper}>
        <CustomInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search posts by topic or content..."
          leftIcon={<Search size={wp(4.4)} color={COLORS.placeholder} />}
          rightIcon={
            searchQuery ? <X size={wp(4.2)} color={COLORS.placeholder} /> : null
          }
          onRightIconPress={() => setSearchQuery('')}
          style={styles.searchInputWrapper}
          accessibilityLabel="Search posts"
          returnKeyType="search"
        />
      </View>

      <View style={styles.filterRow}>
        {FILTERS.map(item => (
          <FilterChip
            key={item.key}
            label={item.label}
            count={counts[item.key]}
            active={activeFilter === item.key}
            onPress={() => setActiveFilter(item.key)}
          />
        ))}
      </View>

      <FlatList
        data={filteredPosts}
        keyExtractor={item => item.postId}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <RecentPostCard
            post={item}
            onPress={handleOpenPost}
            showAction={false}
          />
        )}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        }
      />
    </SafeAreaView>
  );
};

export default PostsScreen;

import React from 'react';
import { View } from 'react-native';
import AppText from '../../common/AppText/Index';
import AppTouchable from '../../common/AppTouchable/Index';
import { ChevronRight, Globe, Layers } from 'lucide-react-native';
import { COLORS, wp } from '../../../constants/Display';
import { POST_STATUS } from '../../../services/content/mockDashboardData';
import StatusBadge from '../../common/StatusBadge/Index';
import styles from './Style';

const ACTION_LABEL = {
  [POST_STATUS.PENDING_APPROVAL]: 'Review & Approve',
  [POST_STATUS.DRAFT]: 'Edit Draft',
  [POST_STATUS.PUBLISHED]: 'View Post',
  [POST_STATUS.REJECTED]: 'View Archived',
};

const RecentPostCard = ({ post, onPress, showAction = true }) => {
  const actionLabel = ACTION_LABEL[post.status] || 'Open';
  const isRejected = post.status === POST_STATUS.REJECTED;

  return (
    <AppTouchable
      activeOpacity={0.85}
      onPress={() => onPress?.(post)}
      style={styles.card}
      accessibilityRole="button"
    >
      <View style={styles.topRow}>
        <StatusBadge status={post.status} />
        <AppText style={styles.timestamp}>{post.updatedAt}</AppText>
      </View>

      <AppText style={styles.topic} numberOfLines={2}>
        {post.topic}
      </AppText>

      <AppText style={styles.excerpt} numberOfLines={2}>
        {post.postText}
      </AppText>

      <View style={styles.footerRow}>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Globe size={wp(3.5)} color={COLORS.mutedText} />
            <AppText style={styles.metaText}>
              {post.sourcesCount} {post.sourcesCount === 1 ? 'source' : 'sources'}
            </AppText>
          </View>
          <View style={styles.metaItem}>
            <Layers size={wp(3.5)} color={COLORS.mutedText} />
            <AppText style={styles.metaText}>v{post.version}</AppText>
          </View>
        </View>

        {showAction ? (
          <View style={styles.actionRow}>
            <AppText
              style={[
                styles.actionText,
                isRejected && styles.actionTextMuted,
              ]}
            >
              {actionLabel}
            </AppText>
            <ChevronRight
              size={wp(4)}
              color={isRejected ? COLORS.mutedText : COLORS.primary}
            />
          </View>
        ) : null}
      </View>
    </AppTouchable>
  );
};

export default RecentPostCard;

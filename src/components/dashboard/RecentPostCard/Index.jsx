import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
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
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress?.(post)}
      style={styles.card}
      accessibilityRole="button"
    >
      <View style={styles.topRow}>
        <StatusBadge status={post.status} />
        <Text style={styles.timestamp}>{post.updatedAt}</Text>
      </View>

      <Text style={styles.topic} numberOfLines={2}>
        {post.topic}
      </Text>

      <Text style={styles.excerpt} numberOfLines={2}>
        {post.postText}
      </Text>

      <View style={styles.footerRow}>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Globe size={wp(3.5)} color={COLORS.mutedText} />
            <Text style={styles.metaText}>
              {post.sourcesCount} {post.sourcesCount === 1 ? 'source' : 'sources'}
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Layers size={wp(3.5)} color={COLORS.mutedText} />
            <Text style={styles.metaText}>v{post.version}</Text>
          </View>
        </View>

        {showAction ? (
          <View style={styles.actionRow}>
            <Text
              style={[
                styles.actionText,
                isRejected && styles.actionTextMuted,
              ]}
            >
              {actionLabel}
            </Text>
            <ChevronRight
              size={wp(4)}
              color={isRejected ? COLORS.mutedText : COLORS.primary}
            />
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

export default RecentPostCard;

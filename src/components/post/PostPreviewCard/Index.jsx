import React from 'react';
import { Image, Linking, View } from 'react-native';
import AppText from '../../common/AppText/Index';
import AppTouchable from '../../common/AppTouchable/Index';
import { Check, ExternalLink, ShieldAlert, X } from 'lucide-react-native';
import { COLORS, wp } from '../../../constants/Display';
import { POST_STATUS } from '../../../services/content/mockDashboardData';
import StatusBadge from '../../common/StatusBadge/Index';
import styles from './Style';

const PostPreviewCard = ({
  post,
  authorName = 'Alex Morgan',
  authorHeadline = 'Senior Product & AI Strategist',
  onAccept,
  onReject,
}) => {
  if (!post) {
    return null;
  }

  const isPending = post.status === POST_STATUS.PENDING_APPROVAL;
  const isPublished = post.status === POST_STATUS.PUBLISHED;
  const isRejected = post.status === POST_STATUS.REJECTED;

  const handleOpenSource = url => {
    if (url) {
      Linking.openURL(url).catch(() => {});
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.authorRow}>
          <View style={styles.avatar}>
            <AppText style={styles.avatarText}>
              {(authorName || 'A')[0].toUpperCase()}
            </AppText>
          </View>
          <View style={styles.authorMeta}>
            <AppText style={styles.authorName}>{authorName}</AppText>
            <AppText style={styles.authorHeadline} numberOfLines={1}>
              {authorHeadline}
            </AppText>
          </View>
        </View>
        <StatusBadge status={post.status} />
      </View>

      <AppText style={styles.postText}>{post.postText}</AppText>

      {post.hashtags && post.hashtags.length > 0 ? (
        <View style={styles.tagsRow}>
          {post.hashtags.map(tag => (
            <View key={tag} style={styles.tagChip}>
              <AppText style={styles.tagText}>{tag}</AppText>
            </View>
          ))}
        </View>
      ) : null}

      {post.imageUrl ? (
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: post.imageUrl }}
            style={styles.postImage}
            resizeMode="cover"
          />
          <AppText style={styles.aiDisclosure}>
            AI-generated image • Version {post.version}
          </AppText>
        </View>
      ) : null}

      {post.sources && post.sources.length > 0 ? (
        <View style={styles.sourcesBox}>
          <AppText style={styles.sourcesTitle}>Verified Research Sources</AppText>
          {post.sources.map(src => (
            <AppTouchable
              key={src.url}
              activeOpacity={0.7}
              onPress={() => handleOpenSource(src.url)}
              style={styles.sourceItem}
            >
              <AppText style={styles.sourceLabel} numberOfLines={1}>
                {src.title}
              </AppText>
              <ExternalLink size={wp(3.6)} color={COLORS.primary} />
            </AppTouchable>
          ))}
        </View>
      ) : null}

      {isPending ? (
        <>
          <View style={styles.safetyNotice}>
            <ShieldAlert size={wp(4)} color={COLORS.primaryDark} />
            <AppText style={styles.safetyText}>
              Review text, image, and tags carefully. Nothing is published until
              you tap Accept.
            </AppText>
          </View>

          <View style={styles.actionsRow}>
            <AppTouchable
              activeOpacity={0.85}
              onPress={() => onReject?.(post)}
              style={[styles.actionBtn, styles.rejectBtn]}
              accessibilityRole="button"
            >
              <X size={wp(4.5)} color={COLORS.error} />
              <AppText style={styles.rejectText}>Reject</AppText>
            </AppTouchable>

            <AppTouchable
              activeOpacity={0.85}
              onPress={() => onAccept?.(post)}
              style={[styles.actionBtn, styles.acceptBtn]}
              accessibilityRole="button"
            >
              <Check size={wp(4.5)} color={COLORS.white} />
              <AppText style={styles.acceptText}>Accept & Publish</AppText>
            </AppTouchable>
          </View>
        </>
      ) : null}

      {isPublished ? (
        <View style={[styles.finalBanner, styles.publishedBanner]}>
          <AppText style={styles.publishedText}>
            Approved & published to LinkedIn.
          </AppText>
        </View>
      ) : null}

      {isRejected ? (
        <View style={[styles.finalBanner, styles.rejectedBanner]}>
          <AppText style={styles.rejectedText}>
            Rejected. This version will never be published to LinkedIn.
          </AppText>
        </View>
      ) : null}
    </View>
  );
};

export default PostPreviewCard;

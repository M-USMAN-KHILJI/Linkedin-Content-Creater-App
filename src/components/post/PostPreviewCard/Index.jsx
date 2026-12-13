import React from 'react';
import { Image, Linking, Text, TouchableOpacity, View } from 'react-native';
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
            <Text style={styles.avatarText}>
              {(authorName || 'A')[0].toUpperCase()}
            </Text>
          </View>
          <View style={styles.authorMeta}>
            <Text style={styles.authorName}>{authorName}</Text>
            <Text style={styles.authorHeadline} numberOfLines={1}>
              {authorHeadline}
            </Text>
          </View>
        </View>
        <StatusBadge status={post.status} />
      </View>

      <Text style={styles.postText}>{post.postText}</Text>

      {post.hashtags && post.hashtags.length > 0 ? (
        <View style={styles.tagsRow}>
          {post.hashtags.map(tag => (
            <View key={tag} style={styles.tagChip}>
              <Text style={styles.tagText}>{tag}</Text>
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
          <Text style={styles.aiDisclosure}>
            AI-generated image • Version {post.version}
          </Text>
        </View>
      ) : null}

      {post.sources && post.sources.length > 0 ? (
        <View style={styles.sourcesBox}>
          <Text style={styles.sourcesTitle}>Verified Research Sources</Text>
          {post.sources.map(src => (
            <TouchableOpacity
              key={src.url}
              activeOpacity={0.7}
              onPress={() => handleOpenSource(src.url)}
              style={styles.sourceItem}
            >
              <Text style={styles.sourceLabel} numberOfLines={1}>
                {src.title}
              </Text>
              <ExternalLink size={wp(3.6)} color={COLORS.primary} />
            </TouchableOpacity>
          ))}
        </View>
      ) : null}

      {isPending ? (
        <>
          <View style={styles.safetyNotice}>
            <ShieldAlert size={wp(4)} color={COLORS.primaryDark} />
            <Text style={styles.safetyText}>
              Review text, image, and tags carefully. Nothing is published until
              you tap Accept.
            </Text>
          </View>

          <View style={styles.actionsRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => onReject?.(post)}
              style={[styles.actionBtn, styles.rejectBtn]}
              accessibilityRole="button"
            >
              <X size={wp(4.5)} color={COLORS.error} />
              <Text style={styles.rejectText}>Reject</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => onAccept?.(post)}
              style={[styles.actionBtn, styles.acceptBtn]}
              accessibilityRole="button"
            >
              <Check size={wp(4.5)} color={COLORS.white} />
              <Text style={styles.acceptText}>Accept & Publish</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : null}

      {isPublished ? (
        <View style={[styles.finalBanner, styles.publishedBanner]}>
          <Text style={styles.publishedText}>
            Approved & published to LinkedIn.
          </Text>
        </View>
      ) : null}

      {isRejected ? (
        <View style={[styles.finalBanner, styles.rejectedBanner]}>
          <Text style={styles.rejectedText}>
            Rejected. This version will never be published to LinkedIn.
          </Text>
        </View>
      ) : null}
    </View>
  );
};

export default PostPreviewCard;

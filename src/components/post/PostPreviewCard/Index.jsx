import React from 'react';
import { ActivityIndicator, Image, Linking, View } from 'react-native';
import { useSelector } from 'react-redux';
import AppText from '../../common/AppText/Index';
import AppTouchable from '../../common/AppTouchable/Index';
import { Check, ExternalLink, RotateCw, ShieldAlert, X } from 'lucide-react-native';
import { COLORS, wp } from '../../../constants/Display';
import { POST_STATUS } from '../../../services/content/postStatus';
import StatusBadge from '../../common/StatusBadge/Index';
import UserAvatar from '../../common/UserAvatar/Index';
import styles from './Style';

// "https://www.postgresql.org/about/news" -> "postgresql.org"
const getSiteName = url =>
  (url || '')
    .replace(/^https?:\/\//i, '')
    .split(/[/?#]/)[0]
    .replace(/^.*@/, '')
    .replace(/^www\./i, '');

const PostPreviewCard = ({ post, onAccept, onReject }) => {
  const linkedInAccount = useSelector(state => state.linkedin);
  const authorName = linkedInAccount.memberName || 'You';

  if (!post) {
    return null;
  }

  const isPending = post.status === POST_STATUS.PENDING_APPROVAL;
  const isPublishing = post.status === POST_STATUS.PUBLISHING;
  const isPublished = post.status === POST_STATUS.PUBLISHED;
  const isRejected = post.status === POST_STATUS.REJECTED;
  const isFailed = post.status === POST_STATUS.FAILED;

  const handleOpenSource = url => {
    if (url) {
      Linking.openURL(url).catch(() => {});
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.authorRow}>
          <UserAvatar name={authorName} uri={linkedInAccount.avatarUrl} size={wp(10)} />
          <View style={styles.authorMeta}>
            <AppText style={styles.authorName}>{authorName}</AppText>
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
          <AppText style={styles.aiDisclosure}>AI-generated image</AppText>
        </View>
      ) : null}

      {post.sources && post.sources.length > 0 ? (
        <View style={styles.sourcesBox}>
          <AppText style={styles.sourcesTitle}>Sources</AppText>
          <AppText style={styles.sourcesHint}>
            Tap a source to check the facts. This list is not posted to LinkedIn.
          </AppText>
          {post.sources.map((src, index) => (
            <AppTouchable
              key={src.url}
              activeOpacity={0.7}
              onPress={() => handleOpenSource(src.url)}
              style={styles.sourceItem}
              accessibilityRole="link"
            >
              <View style={styles.sourceText}>
                <AppText style={styles.sourceLabel} numberOfLines={2}>
                  {`${index + 1}. ${src.title || getSiteName(src.url)}`}
                </AppText>
                <AppText style={styles.sourceSite} numberOfLines={1}>
                  {getSiteName(src.url)}
                </AppText>
              </View>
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

      {isPublishing ? (
        <View style={[styles.finalBanner, styles.publishingBanner]}>
          <ActivityIndicator color={COLORS.primary} />
          <AppText style={styles.publishingText}>Publishing to LinkedIn...</AppText>
        </View>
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

      {isFailed ? (
        <>
          <View style={[styles.finalBanner, styles.rejectedBanner]}>
            <AppText style={styles.rejectedText}>
              {post.errorMessage || 'Publishing to LinkedIn failed.'}
            </AppText>
          </View>
          <AppTouchable
            activeOpacity={0.85}
            onPress={() => onAccept?.(post)}
            style={[styles.actionBtn, styles.acceptBtn, styles.retryBtn]}
            accessibilityRole="button"
          >
            <RotateCw size={wp(4.2)} color={COLORS.white} />
            <AppText style={styles.acceptText}>Try Again</AppText>
          </AppTouchable>
        </>
      ) : null}
    </View>
  );
};

export default PostPreviewCard;
